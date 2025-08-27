import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { 
  Appbar, 
  Avatar, 
  Chip, 
  Searchbar, 
  Snackbar, 
  Surface 
} from "react-native-paper";

// Componentes de Home
import WelcomeBanner from "../components/home/WelcomeBanner";
import OffersCarousel from "../components/home/OffersCarousel";
import NewArrivals from "../components/home/NewArrivals";
import Promotions from "../components/home/Promotions";
import CustomerReviews from "../components/home/CustomerReviews";

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  return (
    <>
      <Appbar.Header style={styles.header}>
        <Appbar.Content
          title="Joyería X-SK"
          subtitle="✨ Elegancia y Exclusividad ✨"
          titleStyle={styles.headerTitle}
          subtitleStyle={styles.headerSubtitle}
        />
        <Avatar.Image 
          size={40} 
          source={require('../../assets/img/user.jpg')} 
          style={styles.avatar} 
        />
      </Appbar.Header>

      <ScrollView style={styles.container}>
        <Searchbar
          placeholder="Buscar joyas..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <View style={styles.chipContainer}>
          <Chip icon="diamond" style={styles.chip} onPress={() => {}}>
            Anillos
          </Chip>
          <Chip icon="necklace" style={styles.chip} onPress={() => {}}>
            Collares
          </Chip>
          <Chip icon="ear-hearing" style={styles.chip} onPress={() => {}}>
            Aretes
          </Chip>
        </View>

        <WelcomeBanner />
        <OffersCarousel />
        <Surface style={styles.surface} elevation={3}>
          <Promotions />
        </Surface>
        <CustomerReviews />
        <NewArrivals />
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={1500}
      >
        Producto agregado 🛒
      </Snackbar>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#D4AF37", 
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
  headerSubtitle: {
    color: "#fff",
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9", 
    padding: 10,
  },
  avatar: {
    backgroundColor: "#fff",
    marginRight: 10,
  },
  searchbar: {
    marginVertical: 10,
    borderRadius: 25,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 5,
  },
  chip: {
    margin: 4,
    borderColor: "#D4AF37",
    borderWidth: 1,
    backgroundColor: "#fff",
  },
  surface: {
    marginVertical: 15,
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#fff",
  },
});
