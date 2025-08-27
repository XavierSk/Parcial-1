import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList, Image, Dimensions } from 'react-native';
import { 
  Card, Title, Paragraph, Button, List, Switch, Snackbar, Dialog, Portal, Appbar 
} from 'react-native-paper'; 

const { width } = Dimensions.get('window');

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);

  const onToggleSwitch = () => setIsFavorite(!isFavorite);
  const onDismissSnackBar = () => setSnackbarVisible(false);
  const showDialog = () => setDialogVisible(true);
  const hideDialog = () => setDialogVisible(false);

  return (
    <>
      <Appbar.Header style={styles.appbar}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={product.name} />
      </Appbar.Header>

      <ScrollView style={styles.container}>
        <Card style={styles.card}>
          {/* Carrusel de imágenes */}
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <Image
                source={typeof item === 'string' ? { uri: item } : item}
                style={styles.image}
              />
            )}
          />

          <Card.Content>
            <Title style={styles.title}>{product.name}</Title>
            <Paragraph style={styles.price}>{product.price}</Paragraph>
            <Paragraph style={styles.description}>{product.description}</Paragraph>
          </Card.Content>

          <Card.Actions style={styles.actions}>
            <Switch value={isFavorite} onValueChange={onToggleSwitch} />
            <Button 
              icon="heart" 
              mode="contained" 
              onPress={() => setSnackbarVisible(true)} // 🔥 Solo muestra mensaje
              style={styles.addButton}
            >
              Marcar favorito
            </Button>
          </Card.Actions>
        </Card>

        <List.Section title="Detalles">
          <List.Item
            title="Categoría"
            description={product.category}
            left={() => <List.Icon icon="tag" />}
          />
          <List.Item
            title="Valoración"
            description={`${product.rating} / 5 (${product.reviews} reseñas)`}
            left={() => <List.Icon icon="star" />}
          />
        </List.Section>

        <Button onPress={showDialog} style={styles.policyButton}>
          Ver políticas de devolución
        </Button>

        <Portal>
          <Dialog visible={dialogVisible} onDismiss={hideDialog}>
            <Dialog.Title>Políticas de Devolución</Dialog.Title>
            <Dialog.Content>
              <Paragraph>
                Tienes 30 días para devolver el producto en su empaque original.
              </Paragraph>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={hideDialog}>Entendido</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={onDismissSnackBar}
        duration={1500}
      >
        Acción realizada ✅
      </Snackbar>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  appbar: { backgroundColor: '#D4AF37' },
  card: { margin: 10, backgroundColor: '#F5F5F5' },
  image: { width: width, height: 300, resizeMode: 'cover' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000000' },
  price: { fontSize: 20, fontWeight: 'bold', color: '#D4AF37', marginVertical: 10 },
  description: { color: '#808080' },
  actions: { justifyContent: 'space-around', padding: 10, alignItems: 'center' },
  addButton: { backgroundColor: '#D4AF37' },
  policyButton: { margin: 10, backgroundColor: '#D4AF37' },
});
