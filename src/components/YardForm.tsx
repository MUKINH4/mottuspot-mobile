import { Yard } from "@/types/types";
import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

interface YardFormProps {
  initialData?: Yard;
  onSubmit: (data: Yard) => Promise<void>;
  title: string;
  buttonText: string;
}

export default function YardForm({ initialData, onSubmit, title, buttonText }: YardFormProps) {
  const [yard, setYard] = useState<Yard>(initialData ?? {
    nome: "",
    cep: "",
    logradouro: "",
    numero: "",
    bairro: "",
    cidade: "",
    estado: "",
    pais: "",
  } as Yard);

  const handleSave = async () => {
    if (
      !yard.nome.trim() ||
      !yard.cep.trim() ||
      !yard.logradouro.trim() ||
      !yard.numero.trim() ||
      !yard.bairro.trim() ||
      !yard.cidade.trim() ||
      !yard.estado.trim() ||
      !yard.pais.trim()
    ) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }
    try {
      await onSubmit(yard);
      Alert.alert("Sucesso", "Operação realizada com sucesso!");
    } catch (error: any) {
      Alert.alert("Erro", error.toString());
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={yard.nome}
          onChangeText={(text) => setYard((prev) => ({ ...prev, nome: text }))}
          placeholder="Nome do pátio"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>CEP</Text>
        <TextInput
          style={styles.input}
          value={yard.cep}
          onChangeText={(text) => setYard((prev) => ({ ...prev, cep: text }))}
          placeholder="CEP"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Logradouro</Text>
        <TextInput
          style={styles.input}
          value={yard.logradouro}
          onChangeText={(text) => setYard((prev) => ({ ...prev, logradouro: text }))}
          placeholder="Logradouro"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Número</Text>
        <TextInput
          style={styles.input}
          value={yard.numero}
          onChangeText={(text) => setYard((prev) => ({ ...prev, numero: text }))}
          placeholder="Número"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Bairro</Text>
        <TextInput
          style={styles.input}
          value={yard.bairro}
          onChangeText={(text) => setYard((prev) => ({ ...prev, bairro: text }))}
          placeholder="Bairro"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Cidade</Text>
        <TextInput
          style={styles.input}
          value={yard.cidade}
          onChangeText={(text) => setYard((prev) => ({ ...prev, cidade: text }))}
          placeholder="Cidade"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Estado</Text>
        <TextInput
          style={styles.input}
          value={yard.estado}
          onChangeText={(text) => setYard((prev) => ({ ...prev, estado: text }))}
          placeholder="Estado"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>País</Text>
        <TextInput
          style={styles.input}
          value={yard.pais}
          onChangeText={(text) => setYard((prev) => ({ ...prev, pais: text }))}
          placeholder="País"
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2F3A4A",
  },
  form: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: "#000000",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#00A651",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
