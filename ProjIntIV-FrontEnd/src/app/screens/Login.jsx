import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { loginUsuario, loginGuia } from "../../services/authService";
import { useAuth } from "../context/authContext";

export default function LoginScreen() {
  const navigation = useNavigation();
  const { salvarUsuario } = useAuth();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleLogin() {
    if (!email.trim() || !senha.trim()) {
      setErro("Preencha todos os campos.");
      return;
    }
    setErro("");
    setLoading(true);

    let dados = null;
    try {
      try {
        dados = await loginUsuario(email.trim(), senha);
      } catch {
        dados = await loginGuia(email.trim(), senha);
      }
    } catch (e) {
      setErro(e.message || "Email ou senha incorretos.");
      setLoading(false);
      return;
    }

    setLoading(false);
    salvarUsuario(dados);
    navigation.navigate("regioes");
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.slogan}>Muito Além do Turismo</Text>
      </View>

      {/* Conteúdo */}
      <View style={styles.content}>
        <Text style={styles.title}>Faça login em sua conta</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Insira seu endereço de email"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          placeholder="Insira sua senha"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
        />

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("senha")}>
          <Text style={styles.link}>Esqueceu sua senha?</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <TouchableOpacity onPress={() => navigation.navigate("cadastroususario")}>
            <Text style={styles.text}>
              Ainda não tem conta?{" "}
              <Text style={styles.link}>Faça seu cadastro!</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("cadastroguia")}>
            <Text style={styles.text}>
              É guia de turismo?{" "}
              <Text style={styles.link}>Clique aqui!</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerSection}>
          <Image
            source={require("../assets/images/Logo-footer.png")}
            style={styles.footerLogo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>Muito Além do Turismo</Text>
        </View>
        <View style={styles.footerIcons}>
          <Ionicons name="logo-whatsapp" size={14} color="#EDB63E" />
          <Ionicons name="mail-outline" size={14} color="#EDB63E" />
          <Ionicons name="logo-instagram" size={14} color="#EDB63E" />
          <Ionicons name="logo-facebook" size={14} color="#EDB63E" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
  },

  header: {
    height: 70,
    backgroundColor: "#041C32",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  logoContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
  },

  logo: {
    width: 55,
    height: 55,
  },

  slogan: {
    color: "#EDB63E",
    fontStyle: "italic",
    fontSize: 20,
    marginLeft: 50,
  },

  content: {
    flex: 1,
    paddingHorizontal: 40,
    paddingTop: 80,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#707070",
    marginBottom: 50,
  },

  label: {
    color: "#0A3A66",
    fontWeight: "600",
    marginBottom: 8,
    fontSize: 15,
  },

  input: {
    backgroundColor: "#FFF",
    height: 55,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  erro: {
    color: "#CC2200",
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#002B52",
    height: 45,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  buttonDisabled: {
    backgroundColor: "#6E8FAA",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  link: {
    textAlign: "center",
    color: "#051E35",
    marginTop: 12,
    textDecorationLine: "underline",
  },

  registerContainer: {
    marginTop: 50,
    alignItems: "center",
    gap: 15,
  },

  text: {
    color: "#6E6E6E",
    fontSize: 16,
  },

  footer: {
    height: 40,
    backgroundColor: "#041C32",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  footerSection: {
    justifyContent: "center",
    alignItems: "center",
  },

  footerLogo: {
    width: 150,
    height: 100,
    marginTop: 10,
  },

  footerText: {
    color: "#EDB63E",
    fontStyle: "italic",
    fontSize: 12,
  },

  footerIcons: {
    flexDirection: "row",
    gap: 10,
    marginLeft: 40,
    marginRight: 20,
  },
});
