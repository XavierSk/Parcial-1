import { View, ScrollView } from 'react-native';
import { Text, TextInput, Button, IconButton } from 'react-native-paper';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function PantallaRegistro() {
  const navigation = useNavigation();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');

  return (
    <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: 'white', flexGrow: 1 }}>

      <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginBottom: 20 }}>
        Registro
      </Text>

      <TextInput
        label="Nombre"
        value={nombre}
        onChangeText={setNombre}
        mode="outlined"
        style={{ marginBottom: 15 }}
      />

      <TextInput
        label="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ marginBottom: 15 }}
      />

      <TextInput
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        mode="outlined"
        secureTextEntry
        style={{ marginBottom: 15 }}
      />

      <TextInput
        label="Confirmar contraseña"
        value={confirmar}
        onChangeText={setConfirmar}
        mode="outlined"
        secureTextEntry
        style={{ marginBottom: 25 }}
      />

      <Button
        mode="contained"
        onPress={() => console.log('Registrarse')}
        buttonColor="#3B82F6"
        contentStyle={{ paddingVertical: 8 }}
        style={{ borderRadius: 8 }}
      >
        Registrarse
      </Button>
    </ScrollView>
  );
}
