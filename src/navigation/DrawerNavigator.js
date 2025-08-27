import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import BottomTabs from "./BottomTabs";
import ProfileScreen from "../screens/ProfileScreen";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen 
        name="Inicio" 
        component={BottomTabs} 
        options={{ title: "Inicio" }} 
      />
      <Drawer.Screen 
        name="Perfil" 
        component={ProfileScreen} 
        options={{ title: "Mi Perfil" }} 
      />
    </Drawer.Navigator>
  );
}
