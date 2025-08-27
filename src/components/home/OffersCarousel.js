import React, { useRef, useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Dimensions,
  ScrollView,
  Animated,
} from "react-native";
import { Text } from "react-native-paper";

const { width } = Dimensions.get("window");

const offers = [
  {
    id: 1,
    title: "Anillo de Diamantes",
    image: require("../../../assets/img/anillo.jpg"),
    price: "$1.900",
    oldPrice: "$2.500",
    tag: "Oferta",
  },
  {
    id: 2,
    title: "Collar de Oro Blanco 24k",
    image: require("../../../assets/img/collar.jpg"),
    price: "$3.500",
    oldPrice: "$4.200",
    tag: "Nuevo",
  },
  {
    id: 3,
    title: "Aretes de Oro 18k",
    image: require("../../../assets/img/aretes.jpg"),
    price: "$1.200",
    oldPrice: "$1.600",
    tag: "Exclusivo",
  },
];

export default function OffersCarousel() {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // ⏱️ Autoplay cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % offers.length;
      setCurrentIndex(nextIndex);

      scrollRef.current?.scrollTo({
        x: width * nextIndex,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  // 🎬 Animación de fade + scale al cambiar de tarjeta
  useEffect(() => {
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.9);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>✨ Ofertas Exclusivas ✨</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        onScroll={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        scrollEventThrottle={16}
      >
        {offers.map((offer, index) => (
          <View key={offer.id} style={{ width, alignItems: "center" }}>
            <Animated.View
              style={[
                styles.card,
                {
                  opacity: currentIndex === index ? fadeAnim : 0.5,
                  transform: [
                    { scale: currentIndex === index ? scaleAnim : 0.9 },
                  ],
                },
              ]}
            >
              {/* 🔖 Etiqueta */}
              <View style={styles.tag}>
                <Text style={styles.tagText}>{offer.tag}</Text>
              </View>

              <Image source={offer.image} style={styles.image} />
              <Text style={styles.title}>{offer.title}</Text>

              {/* 💰 Precios */}
              <View style={styles.prices}>
                <Text style={styles.oldPrice}>{offer.oldPrice}</Text>
                <Text style={styles.price}>{offer.price}</Text>
              </View>
            </Animated.View>
          </View>
        ))}
      </ScrollView>

      {/* 🔘 Indicadores (dots) */}
      <View style={styles.dotsContainer}>
        {offers.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#D4AF37", // Dorado elegante
    marginBottom: 10,
  },
  scroll: {
    flexDirection: "row",
  },
  card: {
    width: width * 0.8,
    marginHorizontal: 10,
    backgroundColor: "#fff",
    borderRadius: 15,
    overflow: "hidden",
    elevation: 5,
    paddingBottom: 10,
  },
  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    paddingTop: 10,
  },
  prices: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },
  oldPrice: {
    fontSize: 14,
    color: "gray",
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D4AF37", // Dorado
  },
  tag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#D4AF37", // Dorado
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  tagText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#bbb",
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: "#D4AF37", // Dorado para el activo ✨
    width: 10,
    height: 10,
  },
});
