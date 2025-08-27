import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

const promotions = [
  {
    id: 1,
    title: "Cadenas de oro",
    oldPrice: "$1.000",
    newPrice: "$800",
    discount: "-20%",
    image: require("../../../assets/img/collar.jpg"),
  },
  {
    id: 2,
    title: "Anillos de plata",
    oldPrice: "$500",
    newPrice: "$425",
    discount: "-15%",
    image: require("../../../assets/img/anillo.jpg"),
  },
];

export default function Promotions() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔥 Promociones</Text>
      {promotions.map((promo) => (
        <View key={promo.id} style={styles.card}>
          <Image source={promo.image} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.promoTitle}>{promo.title}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.oldPrice}>{promo.oldPrice}</Text>
              <Text style={styles.newPrice}>{promo.newPrice}</Text>
              <Text style={styles.discount}>{promo.discount}</Text>
            </View>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Comprar ahora</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff", marginVertical: 10 },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#D4AF37", // Rojo fuego
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fce4ec",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    alignItems: "center",
    elevation: 3,
  },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: 10 },
  info: { flex: 1 },
  promoTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  priceRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  oldPrice: {
    fontSize: 14,
    color: "gray",
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  newPrice: { fontSize: 16, fontWeight: "bold", color: "#D4AF37" },
  discount: {
    marginLeft: 8,
    color: "#fff",
    backgroundColor: "#D4AF37",
    paddingHorizontal: 6,
    borderRadius: 6,
    fontSize: 12,
  },
  button: {
    backgroundColor: "#D4AF37",
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

