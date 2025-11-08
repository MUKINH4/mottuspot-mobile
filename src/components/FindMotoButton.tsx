import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useContext, useEffect, useState, useCallback } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { MqttContext } from "@/src/mqtt/Context/MqttContext";

interface FindMotoButtonProps {
    placa: string;
    descricao: string;
}

export default function FindMotoButton({ placa, descricao }: FindMotoButtonProps) {
    const [ativo, setAtivo] = useState(false);
    const { status, connect, disconnect, subscribe, publish } = useContext(MqttContext);

    const onMessage = useCallback((topic: string, message: string) => {
        try {
            console.log('� Mensagem recebida:', { topic, message });
            const payload = JSON.parse(message);

            // Atualiza o estado se for a moto atual
            if (payload.placa === placa) {
                setAtivo(payload.status === 'ativado');
            }
        } catch (error) {
            console.warn("Erro ao processar mensagem:", error);
        }
    }, [placa]);

    useEffect(() => {
        // Conecta ao MQTT quando o componente é montado
        console.log('🔌 Iniciando conexão MQTT...');
        connect({
            host: 'broker.hivemq.com',
            port: 8884,
            path: '/mqtt',
            protocol: 'wss',
        });

        // Subscreve ao tópico de status quando conectado
        if (status === 'connected') {
            console.log('✅ Conectado! Subscrevendo ao tópico...');
            subscribe('iot/mottuspot/status', onMessage);
        }

        // Desconecta quando o componente é desmontado
        return () => {
            disconnect();
        };
    }, []);

    const handlePress = async () => {
        if (status !== 'connected' && status !== 'subscribed') {
            Alert.alert('Erro', 'Dispositivo não conectado. Tente novamente.');
            return;
        }

        try {
            const comando = {
                placa,
                descricao,
                status: ativo ? 'desativar' : 'ativar',
            };

            console.log('📤 Enviando comando:', comando);
            publish('iot/mottuspot/comando', JSON.stringify(comando));

            // Atualiza estado localmente
            setAtivo(!ativo);

            Alert.alert(
                ativo ? '✅ Desativado' : '🔊 Ativado',
                ativo
                    ? 'Localizador desativado'
                    : 'O localizador da moto está emitindo som e luz!'
            );
        } catch (error) {
            console.error('Erro ao enviar comando:', error);
            Alert.alert('Erro', 'Falha ao enviar comando para o dispositivo');
        }
    };

    const isConnecting = status === 'connecting';
    const isConnected = status === 'connected' || status === 'subscribed';

    return (
        <TouchableOpacity
            onPress={handlePress}
            style={[styles.container, ativo && styles.containerActive]}
            disabled={isConnecting || !isConnected}
        >
            <View style={styles.content}>
                {isConnecting ? (
                    <ActivityIndicator size="small" color="white" />
                ) : (
                    <>
                        <MaterialIcons
                            name={ativo ? "location-off" : "my-location"}
                            size={16}
                            color="white"
                        />
                        <Text style={styles.text}>
                            {ativo ? 'Desativar' : 'Encontrar'}
                        </Text>
                    </>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#008C30',
        borderWidth: 1,
        borderColor: '#008C30',
        padding: 10,
        borderRadius: 5,
        minWidth: 100,
    },
    containerActive: {
        backgroundColor: '#FF6B6B',
        borderColor: '#FF6B6B',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    text: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
