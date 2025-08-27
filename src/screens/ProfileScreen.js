import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Avatar, Title, Caption, List, Divider, TouchableRipple } from 'react-native-paper';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Mi Perfil" />
      </Appbar.Header>
      <View style={styles.userInfoSection}>
       <Avatar.Image 
          size={100} 
          source={require('../../assets/img/user.jpg')} 
      />
        <View style={{marginLeft: 20}}>
            <Title style={styles.title}>Xavier Leonardo</Title>
            <Caption style={styles.caption}>@XavierSk</Caption>
        </View>
      </View>
      <List.Section>
        <List.Subheader>Información</List.Subheader>
        <TouchableRipple onPress={() => {}}>
            <List.Item
                title="xaviersk1109@gmail.co,"
                left={() => <List.Icon icon="email" />}
            />
        </TouchableRipple>
         <TouchableRipple onPress={() => {}}>
            <List.Item
                title="+57 321 778 5659"
                left={() => <List.Icon icon="phone" />}
            />
        </TouchableRipple>
        <Divider />
        <List.Subheader>Ajustes</List.Subheader>
        <TouchableRipple onPress={() => {}}>
            <List.Item
                title="Mis Pedidos"
                left={() => <List.Icon icon="package-variant" />}
            />
        </TouchableRipple>
        <TouchableRipple onPress={() => {}}>
            <List.Item
                title="Lista de Deseos"
                left={() => <List.Icon icon="heart" />}
            />
        </TouchableRipple>
        <TouchableRipple onPress={() => {}}>
            <List.Item
                title="Cerrar Sesión"
                left={() => <List.Icon icon="logout" />}
            />
        </TouchableRipple>
      </List.Section>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  userInfoSection: {
      paddingHorizontal: 30,
      marginBottom: 25,
      marginTop: 25,
      flexDirection: 'row',
      alignItems: 'center',
  },
  title: {
      fontSize: 24,
      fontWeight: 'bold',
  },
  caption: {
      fontSize: 14,
      lineHeight: 14,
      fontWeight: '500',
  },
});

