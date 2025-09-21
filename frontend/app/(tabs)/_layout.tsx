import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2E7D32",
        tabBarStyle: { backgroundColor: "#f9f9f9" },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{ title: "Dashboard", 
            headerShown: false,
            tabBarIcon: ({ color }) => <Ionicons name="home" size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="Community"
        options={{ title: "chats", 
            headerShown: false,
            tabBarIcon: ({ color }) => <Ionicons name="leaf" size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="DiseaseScanner"
        options={{ title: "Disease", 
            headerShown: false,
            tabBarIcon: ({ color }) => <Ionicons name="medkit" size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="Shop"
        options={{ title: "Shop", 
            headerShown: false,
            tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="Profile"
        options={{ title: "Profile", 
            headerShown: false,
            tabBarIcon: ({ color }) => <Ionicons name="person" size={22} color={color} /> }}
      />
    </Tabs>
  );
}
