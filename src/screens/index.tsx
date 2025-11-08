import { getYards } from "@/src/services/fetchData";
import { deleteYard } from "@/src/services/yardCrud";
import { RootStackParamList } from "@/types/navigation";
import { Yard, YardBackend } from "@/types/types";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {

  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [data, setData] = useState([]);

  useEffect(() => {
    (async () => {
      // LIMPA O CACHE ANTIGO - remova essa linha depois que rodar uma vez
      await AsyncStorage.removeItem('yards');

      const cached = await AsyncStorage.getItem('yards');
      if (cached) setData(JSON.parse(cached));
      fetchData();
    })();
  }, []);

  const onRefresh = () => { setRefreshing(true); fetchData(); };

  const fetchData = async () => {
    try {
      const response = await getYards();
      setData(response);
      await AsyncStorage.setItem('yards', JSON.stringify(response));
    } catch (error: any) {
      const message = error?.response?.data?.message ?? error?.message ?? "Erro ao buscar pátios. Tente novamente.";
      Alert.alert("Erro", message);
    } finally {
      setRefreshing(false)
    }
  };


  const handleEdit = (item: Yard) => navigation.navigate('EditYard', { id: item.id });

  const handleDelete = (item: Yard) => {
    Alert.alert(
      "Confirmar",
      "Tem certeza que deseja deletar este pátio?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sim",
          onPress: async () => {
            const response = await deleteYard(item.id);
            if (response.status !== 204) {
              Alert.alert("Erro", "Erro ao deletar pátio");
              return;
            }
            Alert.alert("Sucesso", "Pátio deletado com sucesso!");
            fetchData();
          },
        },
      ]
    );
  };

  const handlePress = (item: Yard) => {
    navigation.navigate("Patio", { patioNome: item.nome, patioId: item.id });
  };

  const renderItem = ({ item }: { item: YardBackend }) => (
    <TouchableOpacity style={styles.card} onPress={() => handlePress(item)}>
      <Text style={styles.cardTitle}>{item.nome}</Text>
      <Text style={styles.cardSubtitle}>
        {item.endereco.logradouro}, {item.endereco.numero}, {item.endereco.bairro} - {item.endereco.cidade}, {item.endereco.estado}
      </Text>
      <Text style={styles.cardDetails}>
        CEP: {item.endereco.cep}
      </Text>
      <View style={styles.cardActions}>
        <TouchableOpacity onPress={() => handleEdit(item)}>
          <Ionicons name="pencil" size={20} color="#fff" style={styles.actionIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item)}>
          <Ionicons name="trash" size={20} color="#fff" style={styles.actionIcon} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container} >
      {/* Barra de busca */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#00A651" style={styles.searchIcon} />
        <TextInput style={styles.searchInput} placeholder="Buscar pátio" placeholderTextColor="#999" />
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color="#00A651" />
        </TouchableOpacity>
      </View>

      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#00A651"]} />
        }
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2F3A4A", // Fundo escuro
    padding: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  filterButton: {
    marginLeft: 8,
  },
  list: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: "#6FBF92", // Fundo verde claro
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  cardDetails: {
    fontSize: 12,
    color: "#D9D9D9",
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionIcon: {
    marginHorizontal: 8,
  },
});