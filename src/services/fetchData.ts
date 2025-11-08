import { Alert } from "react-native";
import { api } from "./api";

export const getYards = async () => {
  try {
    const response = await api.get("/patio");

    return response.data.content;
  } catch (error: any) {
    Alert.alert("Erro ao buscar pátios:", error.response.data.message);
    throw error;
  }
};

export const getMotos = async () => {
  try {
    const response = await api.get("/moto");

    return response.data.content;
  } catch (error: any) {
    Alert.alert("Erro ao buscar pátios: ", error.message);
  }
};
