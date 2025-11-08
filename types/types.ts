export type Yard = {
  id: number;
  nome: string;
  cep: string;
  logradouro: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  pais: string;
};

export type YardBackend = {
  id: number;
  nome: string;
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    pais: string;
  };
};

export type Status = "ATIVO" | "INATIVO";

export type MotoDTO = {
  id: number;
  placa: string;
  descricao: string;
  patioId?: number | string;
  status: Status;
};

export type PatioParams = {
  patioNome: string;
  patioId: string | number;
};
