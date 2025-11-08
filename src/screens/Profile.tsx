import { AuthContext } from "@/src/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import React, { useContext } from "react";
import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

const Profile = () => {
    const { firebaseUser } = useContext(AuthContext);

    const getInitials = (name: string | undefined) => {
        if (!name) return "U";
        return name
            .split(" ")
            .map(word => word.charAt(0))
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const ProfileItem = ({ icon, title, value, onPress }: {
        icon: string;
        title: string;
        value: string;
        onPress?: () => void;
    }) => (
        <TouchableOpacity style={styles.profileItem} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.itemLeft}>
                <View style={styles.iconContainer}>
                    <Ionicons name={icon as any} size={20} color="#00A651" />
                </View>
                <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>{title}</Text>
                    <Text style={styles.itemValue}>{value}</Text>
                </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    {firebaseUser?.photoURL ? (
                        <Image source={{ uri: firebaseUser.photoURL }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>
                                {getInitials(
                                    firebaseUser?.displayName ??
                                    (firebaseUser?.email === null ? undefined : firebaseUser?.email)
                                )}
                            </Text>
                        </View>
                    )}
                </View>
                <Text style={styles.userName}>
                    {firebaseUser?.displayName || "Usuário"}
                </Text>
                <Text style={styles.userEmail}>
                    {firebaseUser?.email}
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Conta</Text>
                
                <ProfileItem
                    icon="calendar-outline"
                    title="Membro desde"
                    value={firebaseUser?.metadata?.creationTime 
                        ? new Date(firebaseUser.metadata.creationTime).toLocaleDateString()
                        : "Não disponível"
                    }
                />
                
                <ProfileItem
                    icon="time-outline"
                    title="Último acesso"
                    value={firebaseUser?.metadata?.lastSignInTime 
                        ? new Date(firebaseUser.metadata.lastSignInTime).toLocaleDateString()
                        : "Agora"
                    }
                />
            </View>

            <View style={styles.bottomSpacing} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    header: {
        backgroundColor: "#2F3A4A",
        paddingTop: 40,
        paddingBottom: 30,
        alignItems: "center",
    },
    avatarContainer: {
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: "#00A651",
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#00A651",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 4,
        borderColor: "#fff",
    },
    avatarText: {
        fontSize: 36,
        fontWeight: "bold",
        color: "#fff",
    },
    userName: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 16,
        color: "#B0B0B0",
    },
    section: {
        backgroundColor: "#fff",
        marginHorizontal: 16,
        marginTop: 20,
        borderRadius: 12,
        paddingVertical: 8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2F3A4A",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    profileItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F8F8F8",
    },
    itemLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#F0F8F0",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },
    itemContent: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#2F3A4A",
        marginBottom: 2,
    },
    itemValue: {
        fontSize: 14,
        color: "#666",
    },
    bottomSpacing: {
        height: 32,
    },
});

export default Profile;