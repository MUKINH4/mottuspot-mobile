# MottuSpot 🏍️�

## Figma

Link: https://www.figma.com/design/sBxll03ljTMoB7qaElmSTB/MottuSpot?node-id=0-1&t=M8ID2quAJJxEnsrF-1

## Vídeo apresentação

Link: https://youtu.be/jVuJHO1_hdc

## Descrição e Proposta

O **MottuSpot** é um aplicativo mobile desenvolvido para organizar e gerenciar os pátios da empresa Mottu, fornecendo rastreamento em tempo real das motos estacionadas.

### Funcionalidades Principais

#### 🔐 **Autenticação**

- Sistema de login e registro de usuários
- Autenticação via Firebase Auth
- Gerenciamento de sessão de usuário

#### 🏢 **Gerenciamento de Pátios**

- Cadastro de novos pátios
- Visualização de lista de pátios
- Edição de informações dos pátios
- Exclusão de pátios

#### 🏍️ **Gerenciamento de Motos**

- Cadastro de motos em pátios específicos
- Visualização de todas as motos
- Visualização de motos por pátio
- Edição de informações das motos
- Exclusão de motos
- Sistema de localização das motos no pátio

#### 🎯 **Localização Inteligente**

Para facilitar a localização das motos, o sistema propõe a instalação de dispositivos em cada moto que permitem:

- Acionar alarme sonoro (beep) para localização auditiva
- Acender luz indicadora para sinalização visual
- Interface mobile intuitiva para acionar esses dispositivos

## Integrantes do Projeto

| Nome           | RM        |
| -------------- | --------- |
| Samuel Heitor  | RM 556731 |
| Lucas Nicolini | RM 557613 |
| Renan Olivi    | RM 557680 |

## Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/FIAP-MOBILE/challenge-mottuspot.git
   cd challenge-mottuspot
   ```

2. Instale as dependências:

   ```bash
   npm install
   # ou
   yarn install
   ```

## Configure o .env

Crie um arquivo .env de acordo com as chaves do arquivo <code>firebaseConfig.ts</code>

## Executando o App

1. Inicie o servidor do Expo:

   ```bash
   npm run start
   # ou
   yarn start
   ```

2. Escolha uma das opções:
   - Abrir no emulador Android (Android Studio)
   - Abrir no simulador iOS (apenas macOS)
   - Escanear o QR Code com o app **Expo Go** no dispositivo físico

Caso as informações não apareçam na tela, sugiro que abra a pasta `services` e dentro do arquivo `api.ts` mude o localhost para seu ip local.
Se isso não funcionar no cmd digite:

```bash
adb reverse tcp:8080 tcp:8080
```

Para rodar esse comando é necessário ter a Command-Line Tools do Android Studio: https://developer.android.com/studio

## Estrutura de Pastas

```
📁 challenge-mottuspot/
├── 📁 src/
│   ├── 📁 components/         # Componentes reutilizáveis
│   │   ├── AddButton.tsx     # Botão de adicionar
│   │   ├── FindMotoButton.tsx # Botão para localizar moto (MQTT)
│   │   ├── LogoutButton.tsx  # Botão de logout
│   │   ├── MotoForm.tsx      # Formulário de moto
│   │   └── YardForm.tsx      # Formulário de pátio
│   │
│   ├── 📁 context/            # Contextos React
│   │   └── AuthContext.tsx   # Contexto de autenticação
│   │
│   ├── 📁 mqtt/               # Integração MQTT/IoT
│   │   ├── 📁 Context/
│   │   │   └── MqttContext.tsx # Provider do MQTT
│   │   ├── 📁 hooks/
│   │   │   └── useMqttClient.ts # Hook de gerenciamento MQTT
│   │   └── 📁 types/
│   │       └── index.ts      # Tipos do MQTT
│   │
│   ├── 📁 navigation/         # Sistema de navegação
│   │   ├── Auth.tsx          # Navegação de autenticação
│   │   ├── index.tsx         # Navegação principal
│   │   └── RootStack.tsx     # Stack Navigator raiz
│   │
│   ├── 📁 screens/            # Telas da aplicação
│   │   ├── index.tsx         # Tela inicial (lista de pátios)
│   │   ├── Login.tsx         # Tela de login
│   │   ├── Register.tsx      # Tela de registro
│   │   ├── Motos.tsx         # Tela com todas as motos
│   │   ├── Patio.tsx         # Tela de motos por pátio
│   │   ├── Profile.tsx       # Tela de perfil
│   │   ├── AddMoto.tsx       # Adicionar nova moto
│   │   ├── EditMoto.tsx      # Editar moto existente
│   │   ├── AddYard.tsx       # Adicionar novo pátio
│   │   └── EditYard.tsx      # Editar pátio existente
│   │
│   └── 📁 services/           # Serviços e APIs
│       ├── api.ts            # Configuração base da API
│       ├── fetchData.ts      # Funções de busca de dados
│       ├── motoCrud.ts       # CRUD de motos
│       └── yardCrud.ts       # CRUD de pátios
│
├── 📁 types/                  # Definições TypeScript
│   ├── auth.ts               # Tipos de autenticação
│   ├── navigation.ts         # Tipos de navegação
│   └── types.ts              # Tipos gerais (Moto, Yard, etc.)
│
├── 📁 assets/                 # Recursos estáticos
│   ├── 📁 fonts/             # Fontes customizadas
│   └── 📁 images/            # Imagens e ícones
│
├── App.tsx                   # Componente raiz com MqttProvider
├── firebaseConfig.ts         # Configuração do Firebase
├── index.ts                  # Ponto de entrada da aplicação
├── app.json                  # Configuração do Expo
├── package.json              # Dependências e scripts
├── tsconfig.json             # Configuração TypeScript
├── eslint.config.js          # Configuração ESLint
└── README.md                 # Documentação do projeto
```

## Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma e ferramentas para React Native
- **TypeScript** - Linguagem com tipagem estática
- **React Navigation** - Biblioteca de navegação
- **Firebase Auth** - Autenticação de usuários
- **AsyncStorage** - Armazenamento local persistente
- **MQTT** - Protocolo de comunicação IoT para localização de motos
- **Buffer** - Polyfill para compatibilidade MQTT

## Scripts Úteis

- `npm run start` — inicia o servidor do Expo
- `npm run android` — inicia no emulador Android
- `npm run ios` — inicia no simulador iOS (macOS)
- `npm run web` — abre no navegador (web)
