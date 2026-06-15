import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function Cadastro() {
  const [temp, setTemp] = useState("");
  const [hum, setHum] = useState("");
  const [vento, setVento] = useState("");

  function handleSave() {
    Alert.alert(
      "Medição salva",
      `Temperatura: ${temp}\nUmidade: ${hum}\nVento: ${vento}`,
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro de Medição</Text>

      <Text style={styles.label}>Temperatura</Text>
      <TextInput
        style={styles.input}
        placeholder="0°C"
        value={temp}
        onChangeText={setTemp}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Umidade</Text>
      <TextInput
        style={styles.input}
        placeholder="%"
        value={hum}
        onChangeText={setHum}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Velocidade do Vento</Text>
      <TextInput
        style={styles.input}
        placeholder="m/s"
        value={vento}
        onChangeText={setVento}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f7f8fa",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 6,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 24,
    backgroundColor: "#1976d2",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
