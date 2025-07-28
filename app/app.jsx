import { View } from 'react-native';
import { ScrollView } from 'react-native';
import { router, Stack } from 'expo-router';
import { List } from 'react-native-paper';


export default function App() {


  return (
    <>
      <Stack.Screen options={{
        title: 'Pantallas',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#f9f8ff',
        },
      }} />

      <ScrollView style={{ backgroundColor: "#f9f8ff" }}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>

          <List.Item
            style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Inicio de sesión"
            left={props => <List.Icon {...props} icon="lock" color='#ed82b2' />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("inicio-sesion")}
          />

          <List.Item
            style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Pantalla principal"
            left={props => <List.Icon {...props} icon="home" color='#4566f896' />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("pantalla-principal")}
          />

          <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Lista de elementos"
            left={props => <List.Icon {...props} icon="format-list-bulleted" color="#e02fc996" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("lista-elementos")}
         />

         <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Detalle de elementos"
            left={props => <List.Icon {...props} icon="account" color="#7c1d6ffd" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("detalle-elemento")}
         />

          <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Formulario de registro"
            left={props => <List.Icon {...props} icon="cog" color="#5c5a5ccc" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("formulario-registro")}
         />

         <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Configuración"
            left={props => <List.Icon {...props} icon="account" color="#5a585acc" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("configuracion")}
         />

         <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Perfil de usuario"
            left={props => <List.Icon {...props} icon="account" color="#5a585acc" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("perfil-usuario")}
         />

         <List.Item
             style={{ backgroundColor: "white", borderRadius: 10, marginBottom: 10 }}
            title="Lista de servicios"
            left={props => <List.Icon {...props} icon="clipboard-list" color="#1d42bb96" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("lista-servicios")}
         />




        </View>
      </ScrollView>
    </>
  );

}
