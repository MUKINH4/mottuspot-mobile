import { NavigatorScreenParams } from "@react-navigation/native";

export type TabParamList = {
  Home: undefined;
  Motos: undefined;
  Profile: undefined;
};

// Tipos para o Stack principal
export type RootStackParamList = {
  Main: NavigatorScreenParams<TabParamList>;
  Login: undefined;
  Register: undefined;
  AddMoto: {
    patioId?: string | number;
    patioName?: string;
  };
  EditMoto: {
    id: number;
    patioId: number | string;
  };
  Patio: {
    patioId: string | number;
    patioNome: string;
  };
  AddYard: undefined;
  EditYard: {
    id: number;
  };
};

