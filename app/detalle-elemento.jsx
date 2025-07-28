import { View, ScrollView } from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function DetalleElemento() {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: 'white', flexGrow: 1 }}>
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <MaterialCommunityIcons
          name="image"
          size={120}
          color="#3B82F6"
          style={{ backgroundColor: '#cbdafe', borderRadius: 20, padding: 20 }}
        />
      </View>

      <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginBottom: 4 }}>
        Elemento uno
      </Text>

      <Text variant="titleMedium" style={{ color: '#333', marginBottom: 15 }}>
        $29,99
      </Text>

      <Text variant="bodyMedium" style={{ color: '#555', marginBottom: 30 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.
      </Text>

      <Button
        mode="contained"
        onPress={() => console.log('Acción realizada')}
        buttonColor="#3B82F6"
        contentStyle={{ paddingVertical: 8 }}
        style={{ borderRadius: 8 }}
      >
        Acción
      </Button>
    </ScrollView>
  );
}

