import { View, ScrollView } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PantallaPrincipal() {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'white',
      }}
    >
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <Text variant="headlineLarge" style={{ fontWeight: 'bold', textAlign: 'center' }}>
          ¡Bienvenido!
        </Text>
        <Text variant="bodyMedium" style={{ textAlign: 'center', marginTop: 8 }}>
          ¡Nos alegra tenerte aquí!
        </Text>
      </View>

      <View style={{ alignItems: 'center', marginBottom: 40 }}>
        <MaterialCommunityIcons name="account-circle" size={150} color="#3B82F6" />
      </View>

      <Button
        mode="contained"
        onPress={() => console.log('Empezar')}
        buttonColor="#3B82F6"
        contentStyle={{ paddingVertical: 8 }}
        style={{ borderRadius: 8 }}
      >
        Empezar
      </Button>
    </ScrollView>
  );
}
