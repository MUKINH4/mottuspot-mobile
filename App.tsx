import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/context/AuthContext";
import { MqttProvider } from "./src/mqtt/Context/MqttContext";
import Index from "./src/navigation/index";

// Polyfills para MQTT funcionar no React Native
global.Buffer = global.Buffer || require('buffer').Buffer;

const App = () => {
  return (
    <AuthProvider>
      <MqttProvider>
        <NavigationContainer>
          <Index />
        </NavigationContainer>
      </MqttProvider>
    </AuthProvider>
  );
};

export default App;