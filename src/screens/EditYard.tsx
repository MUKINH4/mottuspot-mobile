import { getYard, updateYard } from "@/src/services/yardCrud";
import YardForm from "@/src/components/YardForm";
import { NavigationProp, RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Yard } from "@/types/types";
import { RootStackParamList } from "@/types/navigation";

export default function EditYardScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'EditYard'>>();
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'EditYard'>>();
  const { id } = route.params;

  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    (async () => {
      const yard = await getYard(id);
      setInitialData(yard);
    })();
  }, [id]);

  const handleUpdateYard = async (data: Yard) => {
    await updateYard(id, data);
    navigation.goBack();
  };

  if (!initialData) return null;

  return (
    <YardForm
      title="Editar Pátio"
      buttonText="Atualizar"
      initialData={initialData}
      onSubmit={handleUpdateYard}
    />
  );
}
