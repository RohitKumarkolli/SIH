// app/(tabs)/profile.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, Alert, ScrollView, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

// ⚠️ Change this to your backend URL
const API_URL = "http://10.0.2.2:5000/api/profile"; // For Android emulator
// const API_URL = "http://localhost:5000/api/profile"; // For iOS simulator

export default function ProfileScreen() {
  const userId = "12345"; // Example logged-in user ID, later replace with auth
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  // Fetch profile on load
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/${userId}`);
      setProfile(res.data);
      setImage(res.data.profileImage || null);
    } catch (error: any) {
      console.error(error);
      Alert.alert("Error", "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    try {
      setLoading(true);
      await axios.put(`${API_URL}/${userId}`, profile);
      Alert.alert("Success", "Profile updated!");
    } catch (error: any) {
      console.error(error);
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);

      // Upload to backend
      const formData = new FormData();
      formData.append("profileImage", {
        uri,
        type: "image/jpeg",
        name: "profile.jpg",
      } as any);

      try {
        setLoading(true);
        await axios.put(`${API_URL}/${userId}/upload`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        Alert.alert("Success", "Profile picture updated!");
      } catch (err) {
        console.error(err);
        Alert.alert("Error", "Failed to upload image");
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="green" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text>No profile data</Text>
        <Button title="Reload" onPress={fetchProfile} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {/* Profile Image */}
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}><Text>No Image</Text></View>
      )}
      <Button title="Change Profile Picture" onPress={pickImage} />

      {/* Editable Fields */}
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={profile.name}
        onChangeText={(text) => setProfile({ ...profile, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={profile.email}
        onChangeText={(text) => setProfile({ ...profile, email: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={profile.phone}
        onChangeText={(text) => setProfile({ ...profile, phone: text })}
      />

      <Button title="Save Changes" onPress={updateProfile} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginVertical: 10,
  },
  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
});
