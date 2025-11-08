import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "@/src/screens/Login";
import Register from "@/src/screens/Register";

const Stack = createNativeStackNavigator();

export function Auth() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}