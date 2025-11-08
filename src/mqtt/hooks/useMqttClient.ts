import mqtt from "mqtt";
import { ConnectionStatus, OnMessageCallback } from "../types";
import { useCallback, useEffect, useState } from "react";

type useMqttClientProps = {
  status: ConnectionStatus;
  subscribe: (topic: string, onMessage: OnMessageCallback) => void;
  unsubscribe: (topic: string) => void;
  publish: (topic: string, message: string) => void;
  disconnect: () => void;
};

const useMqttClient = (options: mqtt.IClientOptions): useMqttClientProps => {
  const [client, setClient] = useState<mqtt.MqttClient>();
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");

  const subscribe = useCallback(
    (topic: string, onMessage: OnMessageCallback) => {
      if (!client) {
        console.warn("⚠️ Cliente MQTT não conectado para subscribe");
        return;
      }
      setStatus("subscribing");
      console.log("📡 Subscrevendo ao tópico:", topic);

      client.subscribe(topic, (error) => {
        if (error) {
          console.error("❌ Erro ao subscrever:", error);
          setStatus("error");
          return;
        }
        console.log("✅ Subscrito ao tópico:", topic);
        setStatus("subscribed");
        client.on("message", (currentTopic, payload) => {
          console.log("📨 Mensagem MQTT recebida:", {
            currentTopic,
            payload: String(payload),
          });
          const isWildCard = topic.at(-1) === "#";
          const subscribedTopic = isWildCard ? topic.slice(0, -2) : topic;
          if (!currentTopic.startsWith(subscribedTopic)) return;
          onMessage(topic, String(payload));
        });
      });
    },
    [client]
  );

  const unsubscribe = useCallback(
    (topic: string) => {
      if (!client) return;
      client.unsubscribe(topic);
    },
    [client]
  );

  const publish = useCallback(
    (topic: string, message: string) => {
      if (!client) {
        console.warn("⚠️ Cliente MQTT não conectado para publish");
        return;
      }
      console.log("📡 Publicando MQTT:", { topic, message });
      client.publish(topic, message, { qos: 1 }, (error) => {
        if (error) {
          console.error("❌ Erro ao publicar:", error);
        } else {
          console.log("✅ Mensagem publicada com sucesso!");
        }
      });
    },
    [client]
  );

  const disconnect = useCallback(() => {
    if (!client) return;
    client.end();
    setClient(undefined);
    setStatus("disconnected");
  }, [client]);

  useEffect(() => {
    if (!options) return;
    if (!options.host) return;
    if (client) return; // Evita reconexões desnecessárias

    console.log("🔌 Criando conexão MQTT com:", options);
    const mqttClient = mqtt.connect(options);
    setClient(mqttClient);
    setStatus("connecting");

    mqttClient.on("connect", () => {
      console.log("✅ MQTT conectado ao broker!");
      setStatus("connected");
    });

    // Eventos de erro e reconexão
    mqttClient.on("error", (error) => {
      console.error("❌ Erro MQTT:", error);
      setStatus("error");
    });

    mqttClient.on("reconnect", () => {
      setStatus("reconnecting");
    });

    mqttClient.on("offline", () => {
      setStatus("disconnected");
    });

    mqttClient.on("end", () => {
      setStatus("ended");
    });

    // Limpeza ao desmontar o componente
    return () => {
      if (mqttClient) mqttClient.end();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.host, options.port, options.protocol]); // Só reconecta se mudar configuração

  return {
    status,
    subscribe,
    unsubscribe,
    publish,
    disconnect,
  };
};

export default useMqttClient;
