import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📊 Farm Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Soil Health</Text>
        <Text style={styles.cardText}>Upload your soil report for insights</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Market Trends</Text>
        <Text style={styles.cardText}>Check daily crop prices</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Disease Alerts</Text>
        <Text style={styles.cardText}>Detect plant diseases early</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6", padding: 16 },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 16, color: "#2E7D32" },
  card: { backgroundColor: "#F4FFF4", padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: "600", marginBottom: 6 },
  cardText: { fontSize: 14, color: "#555" },
});
