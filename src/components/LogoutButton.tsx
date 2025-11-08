import { AuthContext } from "@/src/context/AuthContext"
import { RootStackParamList } from "@/types/navigation"
import { Ionicons } from "@expo/vector-icons"
import { NavigationProp } from "@react-navigation/native"
import { useNavigation } from "@react-navigation/native"
import React, { useContext } from "react"
import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native"

const LogoutButton = () => {
    const { logout } = useContext(AuthContext);
    const navigation = useNavigation<NavigationProp<RootStackParamList, 'Login'>>();

    const handleLogout = async () => {
        try {
            Alert.alert('Logout', 'Tem certeza que deseja deslogar?',
                [
                    {
                        text: "Cancelar",
                        style: 'cancel'
                    },
                    {
                        text: "Confirmar",
                        onPress: async () => {
                            await logout();
                            Alert.alert("Sucesso", "Deslogado com sucesso!");
                            navigation.navigate("Login")
                        }
                    }
                ]
            )

        } catch (e) {
            throw e;
        }

    }

    return (
        <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.7}
        >
            <Ionicons name="log-out-outline" size={18} color="#fff" style={styles.icon} />
            <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DC3545', // Vermelho para logout
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        marginRight: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3, // Para Android
    },
    icon: {
        marginRight: 6,
    },
    logoutText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    }
});

export default LogoutButton;