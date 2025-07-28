import { View, ScrollView, TextInput as RNTextInput } from 'react-native';
import { Text, TextInput, Button, Divider } from 'react-native-paper';
import { useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Configuracion() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: 'white' }}>
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <Text variant="headlineMedium" style={{ fontWeight: 'bold' }}>INICIAR SESIÓN</Text>
      </View>

      <TextInput
        label="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        left={<TextInput.Icon icon="email-outline" />}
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
        left={<TextInput.Icon icon="lock-outline" />}
        style={{ marginBottom: 5 }}
      />

      <Text style={{ color: '#1d42bb', textAlign: 'right', marginBottom: 20 }}>¿Olvidaste tu contraseña?</Text>

      <Button
        mode="contained"
        onPress={() => console.log('Iniciar sesión')}
        style={{ marginBottom: 20, borderRadius: 5 }}
        buttonColor="#1d42bb"
      >
        INICIAR SESIÓN
      </Button>

      <Divider style={{ marginBottom: 20 }} />

      <Button
        mode="outlined"
        icon={({ size, color }) => <MaterialCommunityIcons name="google" size={size} color="#EA4335" />}
        onPress={() => console.log('Login con Google')}
        style={{ marginBottom: 10, borderRadius: 5 }}
      >
        Iniciar sesión con Google
      </Button>

      <Button
        mode="outlined"
        icon={({ size, color }) => <MaterialCommunityIcons name="apple" size={size} color="black" />}
        onPress={() => console.log('Login con Apple')}
        style={{ borderRadius: 5 }}
      >
        Iniciar sesión con Apple
      </Button>
    </ScrollView>
  );
}

