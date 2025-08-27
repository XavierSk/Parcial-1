import React from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const newArrivals = [
  {
    id: 1,
    name: "Anillo de Plata",
    price: "$800",
    image: require("../../../assets/img/anillo.jpg"),
  },
  {
    id: 2,
    name: "Collar de Oro",
    price: "$2.500",
    image: require("../../../assets/img/collar.jpg"),
  },
  {
    id: 3,
    name: "Aretes Brillantes",
    price: "$1.200",
    image: require("../../../assets/img/aretes.jpg"),
  },
  {
    id: 4,
    name: "Pulsera de Diamantes",
    price: "$3.800",
    image: require("../../../assets/img/pulsera.jpg"),
  },
];

export default function NewArrivals() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🆕 Novedades</Text>
      <View style={styles.grid}>
        {newArrivals.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Nuevo</Text>
            </View>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 15, 
    backgroundColor: "#fff", 
    marginVertical: 10, 
    borderRadius: 12 
  },
  title: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 10, 
    color: "#D4AF37", 
    textAlign: "center" 
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: width * 0.42,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  tag: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#D4AF37",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    zIndex: 1,
  },
  tagText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  image: { 
    width: "100%", 
    height: 120, 
    resizeMode: "cover", 
    borderRadius: 10 
  },
  name: { 
    fontSize: 14, 
    fontWeight: "600", 
    marginTop: 6, 
    textAlign: "center" 
  },
  price: { 
    fontSize: 16, 
    fontWeight: "bold", 
    color: "#D4AF37", 
    marginTop: 2 
  },
});
