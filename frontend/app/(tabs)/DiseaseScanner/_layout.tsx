import React from "react";
import { View, Text ,StatusBar, TouchableOpacity} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView  } from "react-native-safe-area-context";
import Community from "./disease-scanner"; // make sure this path is correct

const Main = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Status Bar with green background */}
      <StatusBar backgroundColor="#16a34a" barStyle="light-content" />
      {/* Header */}
      <View
        style={{
          paddingTop: 4,
          paddingLeft: 12,
          paddingBottom: 10,
          paddingRight: 12,
          backgroundColor: '#16a34a',
          flexDirection: 'row',
          alignItems: 'center',
          elevation: 2,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
         <TouchableOpacity onPress={() => console.log("Menu pressed")}>
           <Ionicons name="menu" size={28} color="#fff" />
         </TouchableOpacity>
        </View>
        <Text style={{ fontSize: 22,paddingLeft: 8, fontWeight: 'bold', color: '#fff' }}>
          Disease Analysis
        </Text>
      </View>

      <Community />
    </SafeAreaView>
  );
};

export default Main;
