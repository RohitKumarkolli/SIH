import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from "react-native";

const products = [
  {
    id: "1",
    name: "Plough",
    price: "₹1500",
    image: "https://cdn-icons-png.flaticon.com/512/766/766453.png",
  },
  {
    id: "2",
    name: "Spade",
    price: "₹300",
    image: "https://cdn-icons-png.flaticon.com/512/2284/2284698.png",
  },
  {
    id: "3",
    name: "Sickle",
    price: "₹200",
    image: "https://cdn-icons-png.flaticon.com/512/1039/1039671.png",
  },
  {
    id: "4",
    name: "Hoe",
    price: "₹450",
    image: "https://cdn-icons-png.flaticon.com/512/766/766464.png",
  },
  {
    id: "5",
    name: "Watering Can",
    price: "₹250",
    image: "https://cdn-icons-png.flaticon.com/512/3125/3125713.png",
  },
  {
    id: "6",
    name: "Wheelbarrow",
    price: "₹1200",
    image: "https://cdn-icons-png.flaticon.com/512/2917/2917242.png",
  },
];

const FarmItems = () => {
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <>
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      numColumns={2}
      contentContainerStyle={{ padding: 10 }}
    />
    
  </>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  price: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#16a34a",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
});

export default FarmItems;
