import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function FarmSetup() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏡 Farm Setup</Text>
      <TextInput placeholder="Enter farm size (in acres)" style={styles.input} />
      <TextInput placeholder="Enter crop type" style={styles.input} />
      <TouchableOpacity style={styles.button} onPress={() => router.push("../(tabs)/Home")}>
      <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#F4FFF4" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#2E7D32", textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 15, backgroundColor: "#fff" },
  button: { backgroundColor: "#2E7D32", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600" },
});
