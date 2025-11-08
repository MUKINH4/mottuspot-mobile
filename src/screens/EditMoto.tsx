import { getMoto, updateMoto } from "@/src/services/motoCrud";
import MotoForm from "@/src/components/MotoForm";
import { MotoDTO } from "@/types/types";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { RootStackParamList } from "@/types/navigation";

export default function EditMotoScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'EditMoto'>>();
  const navigation = useNavigation();
  const { id, patioId } = route.params;
  const [moto, setMoto] = useState<MotoDTO>();

  useEffect(() => {
    (async () => {
      const moto = await getMoto(id);
      setMoto(moto);
    })();
  }, [id]);

  const handleUpdateMoto = async (data: MotoDTO) => {
    await updateMoto(id, {...data, patioId});
    navigation.goBack();
  };

  if (!moto) return null;

  return (
    <MotoForm
      title="Editar Moto"
      buttonText="Atualizar"
      initialData={moto}
      onSubmit={handleUpdateMoto}
    />
  );
}
