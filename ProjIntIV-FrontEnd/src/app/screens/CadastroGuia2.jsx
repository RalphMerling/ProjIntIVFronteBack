import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function CadastroGuia2() {
  const navigation = useNavigation();
  const route = useRoute();
  const dadosPasso1 = route.params || {};

  const [experiencia, setExperiencia] = useState("");
  const [descricao, setDescricao] = useState("");
  const [idioma1, setIdioma1] = useState("");
  const [idioma2, setIdioma2] = useState("");
  const [idioma3, setIdioma3] = useState("");
  const [especialidade1, setEspecialidade1] = useState("");
  const [especialidade2, setEspecialidade2] = useState("");
  const [especialidade3, setEspecialidade3] = useState("");
  const [erro, setErro] = useState("");

  function handleAvancar() {
    if (!experiencia.trim() || !descricao.trim()) {
      setErro("Preencha o tempo de experiência e a frase sobre você.");
      return;
    }
    setErro("");

    const idiomas = [idioma1, idioma2, idioma3]
      .filter((i) => i.trim())
      .join(", ");
    const especialidades = [especialidade1, especialidade2, especialidade3]
      .filter((e) => e.trim())
      .join(", ");

    navigation.navigate("cadastroguia3", {
      ...dadosPasso1,
      anosExperiencia: parseInt(experiencia) || 0,
      descricao: descricao.trim(),
      idiomas,
      especialidades,
    });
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
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Insira mais alguns dados</Text>

        <Text style={styles.label}>Tempo de experiência (anos)</Text>
        <TextInput
          placeholder="Ex: 5"
          placeholderTextColor="#999"
          style={styles.input}
          value={experiencia}
          onChangeText={setExperiencia}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Uma frase sobre você</Text>
        <TextInput
          placeholder="Escreva uma frase que seus turistas irão ver"
          placeholderTextColor="#999"
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
        />

        <Text style={styles.label}>Idiomas</Text>
        <View style={styles.languageContainer}>
          <TextInput
            placeholder="Idioma 1"
            placeholderTextColor="#999"
            style={styles.input}
            value={idioma1}
            onChangeText={setIdioma1}
          />
          <TextInput
            placeholder="Idioma 2"
            placeholderTextColor="#999"
            style={styles.input}
            value={idioma2}
            onChangeText={setIdioma2}
          />
          <TextInput
            placeholder="Idioma 3"
            placeholderTextColor="#999"
            style={styles.input}
            value={idioma3}
            onChangeText={setIdioma3}
          />
        </View>

        <Text style={styles.label}>Especialidades (indique até 3)</Text>
        <View style={styles.languageContainer}>
          <TextInput
            placeholder="Especialidade 1"
            placeholderTextColor="#999"
            style={styles.input}
            value={especialidade1}
            onChangeText={setEspecialidade1}
          />
          <TextInput
            placeholder="Especialidade 2"
            placeholderTextColor="#999"
            style={styles.input}
            value={especialidade2}
            onChangeText={setEspecialidade2}
          />
          <TextInput
            placeholder="Especialidade 3"
            placeholderTextColor="#999"
            style={styles.input}
            value={especialidade3}
            onChangeText={setEspecialidade3}
          />
        </View>

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleAvancar}>
          <Text style={styles.buttonText}>Avançar</Text>
        </TouchableOpacity>
      </ScrollView>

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
    paddingHorizontal: 40,
    paddingTop: 20,
    paddingBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#707070",
    marginBottom: 30,
  },

  label: {
    color: "#0A3A66",
    fontWeight: "600",
    marginBottom: 8,
    fontSize: 15,
    marginTop: 16,
  },

  input: {
    backgroundColor: "#FFF",
    height: 55,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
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
    marginTop: 30,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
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

  languageContainer: {
    marginTop: 1,
  },
});
