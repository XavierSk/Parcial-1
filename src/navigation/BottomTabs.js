import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons"; // 👈 para íconos elegantes
import HomeScreen from "../screens/HomeScreen";
import CatalogScreen from "../screens/CatalogScreen";
import ProductScreen from "../screens/ProductScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#fff", // Fondo blanco
          borderTopWidth: 0,
          elevation: 5,
          height: 60,
        },
        tabBarActiveTintColor: "#D4AF37", // Dorado elegante
        tabBarInactiveTintColor: "#808080", // Gris sutil
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }} 
      />
      <Tab.Screen 
        name="Catalog" 
        component={CatalogScreen} 
        options={{ 
          title: "Catálogo",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="diamond-stone" color={color} size={size} />
          ),
        }} 
      />
      <Tab.Screen 
        name="Product" 
        component={ProductScreen} 
        options={{ 
          title: "Productos",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="bag-personal" color={color} size={size} />
          ),
        }} 
      />
    </Tab.Navigator>
  );
}
