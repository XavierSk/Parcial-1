import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Avatar, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function PantallaPerfil() {
  const navigation = useNavigation();

  const opciones = [
    { id: 1, titulo: 'Editar perfil', icono: 'account-edit' },
    { id: 2, titulo: 'Notificaciones', icono: 'bell-outline' },
    { id: 3, titulo: 'Configuración', icono: 'cog-outline' },
    { id: 4, titulo: 'Ayuda', icono: 'help-circle-outline' },
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: 'white', flexGrow: 1 }}>

      <View style={{ alignItems: 'center', marginVertical: 20 }}>
        <Avatar.Icon size={100} icon="account" color="#9CA3AF" style={{ backgroundColor: '#E5E7EB' }} />
        <Text variant="titleLarge" style={{ fontWeight: 'bold', marginTop: 10 }}>
          John Doe
        </Text>
        <Text variant="bodyMedium" style={{ color: '#6B7280' }}>
          johndoe@email.com
        </Text>
      </View>


      {opciones.map(opcion => (
        <TouchableOpacity
          key={opcion.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#F3F4F6',
            borderRadius: 8,
            padding: 14,
            marginBottom: 12,
          }}
          onPress={() => console.log(`Presionaste ${opcion.titulo}`)}
          activeOpacity={0.8}
        >
          <IconButton icon={opcion.icono} size={20} />
          <Text style={{ fontSize: 16 }}>{opcion.titulo}</Text>
        </TouchableOpacity>
      ))}

      <Text
        style={{
          marginTop: 40,
          color: '#3B82F6',
          textAlign: 'center',
          fontWeight: 'bold',
          fontSize: 16,
        }}
        onPress={() => console.log('Cerrar sesión')}
      >
        Cerrar sesión
      </Text>
    </ScrollView>
  );
}
