import { useState } from "react";

import {
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Registro({ navigation }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarsenha, setconfirmarSenha] = useState("");

  return (
    <ImageBackground
      source={require("../../assets/images/fotoestacao.jpg")}
      style={estilos.background}
      imageStyle={estilos.backgroundImage}
    >
      <View style={estilos.container}>
        <View style={estilos.card}>
          <Text style={estilos.titulo}>Estação Meteorológica</Text>
          <Text style={estilos.subtitulo}>Acesse sua conta com segurança</Text>

          <TextInput
            style={estilos.input}
            placeholder="E-mail"
            placeholderTextColor="#8a8a93"
            keyboardType="email-address"
            autoCapitalize="none"
            value={usuario}
            onChangeText={setUsuario}
          />

          <TextInput
            style={estilos.input}
            placeholder="Senha"
            placeholderTextColor="#8a8a93"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
          <TextInput
            style={estilos.input}
            placeholder="confirmarSenha"
            placeholderTextColor="#8a8a93"
            secureTextEntry
            value={confirmarsenha}
            onChangeText={setconfirmarSenha}
          />

          <TouchableOpacity
            style={estilos.button}
            onPress={() => navigation.replace("Principal")}
          >
            <Text style={estilos.buttonText}>cadastrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.linkContainer}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={estilos.linkText}>Criar conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffffcc",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0b3d91",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: "#555555",
    marginBottom: 20,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 14,
    backgroundColor: "#ffffff",
    color: "#0b3d91",
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: "#5b5bf1",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  linkContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  linkText: {
    color: "#1c1c1e",
    fontSize: 14,
    fontWeight: "600",
  },
  background: {
    flex: 1,
    width: "100%",
  },
  backgroundImage: {
    resizeMode: "cover",
  },
});
