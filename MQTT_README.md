# 🚀 Conexão MQTT com ESP32 - MottuSpot

## 📡 Visão Geral

Este serviço conecta o aplicativo mobile ao dispositivo ESP32 (simulado no Wokwi) via protocolo MQTT usando o broker público HiveMQ.

## 🔧 Arquitetura

```
┌─────────────────┐         MQTT          ┌──────────────────┐
│  App Mobile     │◄──────────────────────►│  Broker HiveMQ   │
│  (React Native) │                        │  broker.hivemq   │
└─────────────────┘                        └──────────────────┘
                                                     ▲
                                                     │ MQTT
                                                     ▼
                                           ┌──────────────────┐
                                           │   ESP32 Wokwi    │
                                           │  (LED + Buzzer)  │
                                           └──────────────────┘
```

## 📋 Tópicos MQTT

### 📤 Publicação (App → ESP32)
- **Tópico**: `iot/mottuspot/comando`
- **Payload**:
```json
{
  "placa": "ABC-1234",
  "descricao": "Moto vermelha",
  "status": "ativar" // ou "desativar"
}
```

### 📥 Subscrição (ESP32 → App)
- **Tópico**: `iot/mottuspot/status`
- **Payload**:
```json
{
  "placa": "ABC-1234",
  "descricao": "Moto vermelha",
  "status": "ativado" // ou "desativado"
}
```

## 🎯 Como Funciona

### 1. Conexão Automática
Quando o componente `FindMotoButton` é montado, ele:
- ✅ Conecta automaticamente ao broker MQTT
- ✅ Subscreve ao tópico de status
- ✅ Escuta mudanças de estado do dispositivo

### 2. Ativar Localizador
Quando o usuário clica em "Encontrar":
- 📤 Envia comando `{"status": "ativar"}` para o ESP32
- 🔊 ESP32 liga LED e Buzzer
- 📩 ESP32 publica status `{"status": "ativado"}`
- ✅ App recebe confirmação e atualiza UI

### 3. Desativar Localizador
Quando o usuário clica em "Desativar":
- 📤 Envia comando `{"status": "desativar"}` para o ESP32
- 🔇 ESP32 desliga LED e Buzzer
- 📩 ESP32 publica status `{"status": "desativado"}`
- ✅ App recebe confirmação e atualiza UI

## 🧩 Componentes

### `connectDevice.ts`
Serviço principal de conexão MQTT:
```typescript
import { conectarMQTT, ativarLocalizador, desativarLocalizador } from '@/services/connectDevice';

// Conectar
await conectarMQTT((status) => {
  console.log('Status:', status);
});

// Ativar
await ativarLocalizador("ABC-1234", "Moto vermelha");

// Desativar
await desativarLocalizador("ABC-1234", "Moto vermelha");
```

### `FindMotoButton.tsx`
Botão inteligente com conexão MQTT integrada:
```tsx
<FindMotoButton 
  placa="ABC-1234" 
  descricao="Moto vermelha" 
/>
```

## 🎨 Estados Visuais

| Estado | Cor | Ícone | Texto |
|--------|-----|-------|-------|
| **Inativo** | 🟢 Verde (#008C30) | `my-location` | "Encontrar" |
| **Ativo** | 🔴 Vermelho (#FF6B6B) | `location-off` | "Desativar" |

## 🔌 Testando com Wokwi

### 1. Abra o simulador Wokwi com o código Arduino fornecido
### 2. O ESP32 conectará automaticamente ao broker HiveMQ
### 3. No app, navegue até a lista de motos de um pátio
### 4. Clique no botão "Encontrar" de uma moto
### 5. Observe:
   - 🔊 LED acende no Wokwi
   - 🔊 Buzzer emite som intermitente
   - ✅ Botão fica vermelho com texto "Desativar"
   - 📱 Alert confirma ativação

## 🐛 Troubleshooting

### ❌ "Cliente MQTT não conectado"
**Solução**: Aguarde alguns segundos para a conexão ser estabelecida ou recarregue a tela.

### ❌ "Erro ao enviar comando"
**Solução**: Verifique se o Wokwi está rodando e conectado ao broker.

### ❌ Botão não muda de estado
**Solução**: Verifique se a placa no código Arduino (`ABC-1234`) corresponde à placa da moto no app.

## 📦 Dependências

```json
{
  "mqtt": "^5.x.x"
}
```

Instalação:
```bash
npm install mqtt
```

## 🔐 Segurança

⚠️ **Aviso**: Este exemplo usa um broker público sem autenticação. Para produção:
- Use broker privado com TLS/SSL
- Implemente autenticação (username/password ou certificados)
- Use tópicos únicos por dispositivo
- Implemente validação de payloads

## 📚 Referências

- [MQTT.js Documentation](https://github.com/mqttjs/MQTT.js)
- [HiveMQ Public Broker](https://www.hivemq.com/mqtt/public-mqtt-broker/)
- [Wokwi ESP32 Simulator](https://wokwi.com/)
