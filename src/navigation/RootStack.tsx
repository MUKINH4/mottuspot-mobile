import AddButton from "@/src/components/AddButton";
import LogoutButton from "@/src/components/LogoutButton";
import HomeScreen from "@/src/screens";
import AddMotoScreen from "@/src/screens/AddMoto";
import AddYardScreen from "@/src/screens/AddYard";
import EditMotoScreen from "@/src/screens/EditMoto";
import EditYardScreen from "@/src/screens/EditYard";
import MotosScreen from "@/src/screens/Motos";
import Patio from "@/src/screens/Patio";
import Profile from "@/src/screens/Profile";
import { EvilIcons, Feather, Fontisto } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

const Tabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BottomTabs() {
    return (
        <Tabs.Navigator
            screenOptions={{
                tabBarActiveTintColor: "#008C30",
                tabBarInactiveTintColor: "#000",
            }}
        >
            <Tabs.Screen
                name="Home"
                component={HomeScreen}
                options={({ navigation }) => {
                    const handleAddYard = () => {
                        navigation.getParent()?.navigate("AddYard");
                    };

                    return {
                        headerRight: () => <AddButton onPress={handleAddYard} />,
                        headerTitle: "MottuSpot",
                        title: "Tela inicial",
                        tabBarIcon: ({ color, size }) => (
                            <Feather name="home" size={size} color={color} />
                        ),
                    };
                }}
            />
            <Tabs.Screen
                name="Motos"
                component={MotosScreen}
                options={{
                    headerTitle: "Todas as Motos",
                    title: "Motos",
                    tabBarIcon: ({ color, size }) => (
                        <Fontisto name="motorcycle" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="Profile"
                component={Profile}
                options={{
                    headerRight: () => <LogoutButton />,
                    headerTitle: "Perfil",
                    title: "Perfil",
                    tabBarIcon: ({ color, size }) => (
                        <EvilIcons name="user" size={size} color={color} />
                    ),
                }}
            />
        </Tabs.Navigator>
    );
}

export default function RootStack() {

    return (
        <Stack.Navigator>
            <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
            <Stack.Screen
                name="Patio"
                component={Patio}
                options={({ route, navigation: stackNav }: { route: { params?: { patioId?: number; patioName?: string } }; navigation: any }) => {
                    const handleAddMoto = () => {
                        stackNav.navigate("AddMoto", {
                            patioId: route.params?.patioId,
                            patioName: route.params?.patioName,
                        });
                    };

                    return {
                        headerShown: true,
                        headerTitle: "Motos por Pátio",
                        headerRight: () => <AddButton onPress={handleAddMoto} />,
                    };
                }}
            />
            <Stack.Screen name="AddYard" component={AddYardScreen} options={{ headerTitle: "Adicionar Pátio" }} />
            <Stack.Screen name="AddMoto" component={AddMotoScreen} options={{ headerTitle: "Adicionar Moto" }} />
            <Stack.Screen name="EditYard" component={EditYardScreen} options={{ headerTitle: "Editar Pátio" }} />
            <Stack.Screen name="EditMoto" component={EditMotoScreen} options={{ headerTitle: "Editar Moto" }} />
        </Stack.Navigator>
    )
}