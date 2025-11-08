import YardForm from "@/src/components/YardForm";
import { addYard } from "@/src/services/yardCrud";
import { RootStackParamList } from "@/types/navigation";
import { Yard } from "@/types/types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";

export default function AddYardScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'AddYard'>>();

  const handleAddYard = async (data: Yard) => {
    await addYard(data);
    navigation.goBack();
  };

  return (
    <YardForm
      title="Adicionar Pátio"
      buttonText="Salvar"
      onSubmit={handleAddYard}
    />
  );
}
