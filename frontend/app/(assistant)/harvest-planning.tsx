import { View, Text, StyleSheet } from "react-native";

export default function HarvestPlanning() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌾 Harvest Planning</Text>
      <Text style={styles.subtitle}>Plan optimal harvest timing</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>Estimated Harvest: 90 days</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardText}>Expected Yield: 25 Quintals</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#2E7D32" },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 20 },
  card: { backgroundColor: "#F4FFF4", padding: 16, borderRadius: 10, marginBottom: 12 },
  cardText: { fontSize: 16 },
});
