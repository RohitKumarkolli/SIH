import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const Community = () => {
  // Dummy posts (replace later with API/DB data)
  const posts = [
    {
      id: 1,
      name: "Rohit Kumar",
      avatar: "https://i.pravatar.cc/150?img=3",
      time: "2h ago",
      message: "Excited to share our progress in the SIH project 🚀!",
    },
    {
      id: 2,
      name: "Anjali Sharma",
      avatar: "https://i.pravatar.cc/150?img=5",
      time: "5h ago",
      message: "Does anyone know how to integrate ML model with React Native?",
    },
    {
      id: 3,
      name: "Karan Verma",
      avatar: "https://i.pravatar.cc/150?img=8",
      time: "1d ago",
      message: "We should collaborate on testing ideas together 👩‍💻👨‍💻",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView style={{ flex: 1, padding: 16 }}>
        {posts.map((post) => (
          <View
            key={post.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
              elevation: 1,
            }}
          >
            {/* User Info */}
            <View
              style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}
            >
              <Image
                source={{ uri: post.avatar }}
                style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
              />
              <View>
                <Text style={{ fontWeight: "600", color: "#111" }}>
                  {post.name}
                </Text>
                <Text style={{ fontSize: 12, color: "#6b7280" }}>
                  {post.time}
                </Text>
              </View>
            </View>

            {/* Message */}
            <Text style={{ color: "#374151" }}>{post.message}</Text>

            {/* Actions */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-start",
                marginTop: 8,
              }}
            >
              <TouchableOpacity style={{ flexDirection: "row", marginRight: 16 }}>
                <Ionicons name="heart-outline" size={20} color="#ef4444" />
                <Text style={{ marginLeft: 4, color: "#ef4444" }}>Like</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ flexDirection: "row" }}>
                <Ionicons name="chatbubble-outline" size={20} color="#3b82f6" />
                <Text style={{ marginLeft: 4, color: "#3b82f6" }}>Comment</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Community;
