import MotoForm from "@/src/components/MotoForm";
import { addMoto } from "@/src/services/motoCrud";
import { RootStackParamList } from "@/types/navigation";
import { MotoDTO } from "@/types/types";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";

export default function AddMotoScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'AddMoto'>>();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'AddMoto'>>();
  const { patioId, patioName } = route.params;

  const handleAddMoto = async (data: MotoDTO) => {
    await addMoto({ ...data, patioId });
    navigation.goBack();
  };

  return (
    <MotoForm
      patioName={patioName}
      title="Adicionar Moto"
      buttonText="Salvar"
      onSubmit={handleAddMoto}
    />
  );
}
