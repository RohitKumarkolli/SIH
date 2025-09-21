import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 Welcome to AgriAssist</Text>
      <Text style={styles.subtitle}>Your smart farming companion</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("./language-selection")}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#F4FFF4" },
  title: { fontSize: 26, fontWeight: "bold", color: "#2E7D32", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#555", textAlign: "center", marginBottom: 30 },
  button: { backgroundColor: "#2E7D32", paddingVertical: 12, paddingHorizontal: 30, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
