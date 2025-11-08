import { MotoDTO } from "@/types/types";
import { api } from "./api";

export const addMoto = async (payload: MotoDTO) => {

  try {
    const response = await api.post("/moto", payload);
    return response;
  } catch (error: any) {

    if (error.response) {
      throw new Error(
        error.response.payload?.message ||
          "Erro ao adicionar moto. Verifique os dados e tente novamente."
      );
    } else if (error.request) {
      throw new Error(
        "Não foi possível conectar ao servidor. Verifique sua conexão com a internet."
      );
    } else {
      throw new Error("Ocorreu um erro inesperado. Tente novamente mais tarde.");
    }
  }
};
export const deleteMoto = async (id: number) => {
  try {
    const response = await api.delete(`moto/${id}`);
    return response.status;
  } catch (e: any) {
    throw new Error(
      e.response?.data?.message || "Erro ao deletar moto. Tente novamente mais tarde."
    );
  }
};
export const getMoto = async (id: number) => {
  try {
    const response = await api.get(`/moto/${id}`);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.payload?.message || "Erro ao buscar moto.");
  }
};

export const updateMoto = async (id: number, payload: MotoDTO) => {
  try {
    const response = await api.put(`/moto/${id}`, payload);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.payload?.message || "Erro ao atualizar moto.");
  }
};