// @ts-ignore - MQTT types have export issues with React Native
const mqtt = require('mqtt/dist/mqtt');
import { Alert } from 'react-native';

// ====== Configuração MQTT ======
// Usando WebSocket pois React Native não suporta TCP direto
const BROKER_URL = 'ws://broker.hivemq.com:8884/mqtt';
const TOPIC_SUBSCRIBE = 'iot/mottuspot/status';
const TOPIC_PUBLISH = 'iot/mottuspot/comando';

// ====== Cliente MQTT ======
let client: any = null;

// ====== Tipos ======
export interface DispositivoStatus {
  placa: string;
  descricao: string;
  status: 'ativado' | 'desativado';
}

export interface ComandoDispositivo {
  placa: string;
  descricao: string;
  status: 'ativar' | 'desativar';
}

// ====== Conecta ao broker MQTT ======
export const conectarMQTT = (
  onStatusReceived?: (data: DispositivoStatus) => void
): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    try {
      console.log('🔌 Conectando ao broker MQTT...');
      console.log('MQTT object:', mqtt);
      console.log('MQTT.connect:', mqtt.connect);
      
      client = mqtt.connect(BROKER_URL, {
        clientId: `mottuspot_mobile_${Math.random().toString(16).substr(2, 8)}`,
        clean: true,
        reconnectPeriod: 1000,
      });

      client.on('connect', () => {
        console.log('✅ Conectado ao broker MQTT');
        
        // Subscreve ao tópico de status
        client?.subscribe(TOPIC_SUBSCRIBE, (err: Error | null) => {
          if (err) {
            console.error('❌ Erro ao subscrever:', err);
            reject(err);
          } else {
            console.log(`📡 Inscrito no tópico: ${TOPIC_SUBSCRIBE}`);
            resolve(true);
          }
        });
      });

      client.on('error', (err: Error) => {
        console.error('❌ Erro MQTT:', err);
        Alert.alert('Erro MQTT', err.message);
        reject(err);
      });

      client.on('message', (topic: string, payload: Buffer) => {
        try {
          const data = JSON.parse(payload.toString()) as DispositivoStatus;
          console.log('📩 Mensagem recebida:', data);
          
          if (onStatusReceived) {
            onStatusReceived(data);
          }
        } catch (error) {
          console.error('❌ Erro ao processar mensagem:', error);
        }
      });

      client.on('offline', () => {
        console.log('⚠️ Cliente MQTT offline');
      });

      client.on('reconnect', () => {
        console.log('🔄 Reconectando ao MQTT...');
      });

    } catch (error) {
      console.error('❌ Erro ao conectar:', error);
      reject(error);
    }
  });
};

// ====== Envia comando para o dispositivo ======
export const enviarComando = (comando: ComandoDispositivo): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    if (!client || !client.connected) {
      const erro = 'Cliente MQTT não conectado';
      console.error('❌', erro);
      Alert.alert('Erro', 'Não conectado ao dispositivo. Tente reconectar.');
      reject(new Error(erro));
      return;
    }

    try {
      const payload = JSON.stringify(comando);
      console.log('📤 Enviando comando:', payload);

      client.publish(TOPIC_PUBLISH, payload, { qos: 1 }, (err?: Error) => {
        if (err) {
          console.error('❌ Erro ao publicar:', err);
          Alert.alert('Erro', 'Falha ao enviar comando para o dispositivo');
          reject(err);
        } else {
          console.log('✅ Comando enviado com sucesso');
          resolve(true);
        }
      });
    } catch (error) {
      console.error('❌ Erro ao enviar comando:', error);
      reject(error);
    }
  });
};

// ====== Ativar localizador ======
export const ativarLocalizador = async (placa: string, descricao: string) => {
  return enviarComando({
    placa,
    descricao,
    status: 'ativar',
  });
};

// ====== Desativar localizador ======
export const desativarLocalizador = async (placa: string, descricao: string) => {
  return enviarComando({
    placa,
    descricao,
    status: 'desativar',
  });
};

// ====== Desconecta do broker MQTT ======
export const desconectarMQTT = () => {
  if (client) {
    client.end();
    client = null;
    console.log('🔌 Desconectado do MQTT');
  }
};

// ====== Verifica se está conectado ======
export const estaConectado = (): boolean => {
  return client?.connected ?? false;
};
