import React from "react";
import { ScrollView, Text, View, StatusBar , TouchableOpacity} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import FarmItems from "./farm-items";

const Main = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Status Bar with green background */}
      <StatusBar backgroundColor="#16a34a" barStyle="light-content" />
      
      {/* Full green background behind header */}
      <View style={{ backgroundColor: '#16a34a' }}>
        {/* Header */}
        <View
          style={{
            paddingTop: 4,
            paddingLeft: 12,
            paddingBottom: 10,
            paddingRight: 12,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
             <TouchableOpacity onPress={() => console.log("Menu pressed")}>
               <Ionicons name="menu" size={28} color="#fff" />
             </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 22,paddingLeft: 8, fontWeight: 'bold', color: '#fff' }}>
            Shopping
          </Text>
        </View>
      </View>

      {/* Body */}
      <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
        
        {/* Farm Items component */}
        <FarmItems />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Main;