import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StatusBar,Text, View , TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Dashboard from './dashboard';

export default function HomePage() {
  return (
    <SafeAreaView style={{ flex: 2, backgroundColor: '#fff' }}>
      {/* Status Bar with green background */}
      <StatusBar backgroundColor="#16a34a" barStyle="light-content" />
      {/* Header */}
      <View
        style={{
          paddingTop: 4,
          paddingLeft: 12,
          paddingBottom: 10,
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
        <Text style={{ fontSize: 22, paddingLeft: 8,fontWeight: 'bold', color: '#fff' }}>
          Home
        </Text>
      </View>

      {/* Body */}
      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Welcome */}
        <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
          Welcome back 👋
        </Text>
        
        <Dashboard />
      </ScrollView>
    </SafeAreaView>
  );
}
