import React, { useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const initialData = [
  { id: "1", temp: "23.5", hum: "56", vento: "3.2", time: "2026-06-15 09:12" },
  { id: "2", temp: "25.1", hum: "50", vento: "4.0", time: "2026-06-14 17:03" },
  { id: "3", temp: "22.8", hum: "62", vento: "2.5", time: "2026-06-13 12:45" },
];

export default function Relatorio() {
  const [data, setData] = useState(initialData);

  function handleDetails(item) {
    Alert.alert(
      "Detalhes da medição",
      `Temperatura: ${item.temp}°C\nUmidade: ${item.hum}%\nVento: ${item.vento} m/s\n${item.time}`,
    );
  }

  function handleDelete(id) {
    setData((prev) => prev.filter((it) => it.id !== id));
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: "https://via.placeholder.com/64" }}
          style={styles.thumb}
        />
        <View style={styles.info}>
          <Text style={styles.time}>{item.time}</Text>
          <Text style={styles.metric}>
            Temperatura: <Text style={styles.value}>{item.temp}°C</Text>
          </Text>
          <Text style={styles.metric}>
            Umidade: <Text style={styles.value}>{item.hum}%</Text>
          </Text>
          <Text style={styles.metric}>
            Vento: <Text style={styles.value}>{item.vento} m/s</Text>
          </Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleDetails(item)}
          >
            <Text style={styles.buttonText}>Detalhes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.delete]}
            onPress={() => handleDelete(item.id)}
          >
            <Text style={styles.buttonText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relatório de Medições</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={data.length ? null : styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma medição registrada</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f7f8fa" },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  info: { flex: 1 },
  time: { fontSize: 12, color: "#666", marginBottom: 6 },
  metric: { fontSize: 14, color: "#333" },
  value: { fontWeight: "600", color: "#111" },
  actions: { justifyContent: "center" },
  button: {
    backgroundColor: "#1976d2",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
  delete: { backgroundColor: "#d32f2f" },
  buttonText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
  },
  emptyText: { color: "#666" },
});
