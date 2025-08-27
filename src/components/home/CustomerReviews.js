import React from "react";
import { View, Text, StyleSheet } from "react-native";

const reviews = [
  { id: 1, text: "Excelente calidad, volveré a comprar.", name: "María", rating: 5 },
  { id: 2, text: "Me encantó mi anillo, justo lo que esperaba.", name: "Juan", rating: 5 },
  { id: 3, text: "Muy buena atención y envío rápido.", name: "Sofía", rating: 4 },
];

export default function CustomerReviews() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⭐ Opiniones de Clientes</Text>

      {reviews.map((review) => (
        <View key={review.id} style={styles.card}>
          {/* Estrellas */}
          <Text style={styles.stars}>
            {"⭐".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
          </Text>

          {/* Opinión */}
          <Text style={styles.text}>"{review.text}"</Text>

          {/* Cliente */}
          <Text style={styles.name}>- {review.name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff", marginVertical: 10 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10, textAlign: "center" },

  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2, // sombra Android
    shadowColor: "#000", // sombra iOS
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  stars: {
    fontSize: 14,
    color: "#D4AF37",
    marginBottom: 5,
  },
  text: {
    fontSize: 15,
    fontStyle: "italic",
    marginBottom: 5,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    textAlign: "right",
  },
});
