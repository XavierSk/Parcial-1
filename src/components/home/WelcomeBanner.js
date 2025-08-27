import React from "react";
import { StyleSheet, View, ImageBackground } from "react-native";
import { Text } from "react-native-paper";

export default function WelcomeBanner() {
  return (
    <ImageBackground
        source={require("../../../assets/img/img4.jpg")}
      style={styles.banner}
      imageStyle={{ borderRadius: 15 }}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>✨ Brilla con Elegancia ✨</Text>
        <Text style={styles.subtitle}>Descubre nuestras joyas exclusivas</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 200,
    marginBottom: 20,
    borderRadius: 15,
    overflow: "hidden",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // filtro oscuro para resaltar texto
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  title: {
    color: "#D4AF37", // Dorado
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#fff",
    fontSize: 16,
    marginTop: 5,
    textAlign: "center",
  },
});
