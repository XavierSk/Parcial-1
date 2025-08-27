// src/screens/CatalogScreen.js

import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Appbar, Card, Title, Paragraph, Searchbar, Chip, Surface, ActivityIndicator } from 'react-native-paper';
import { products } from '../data/products';   // <<--- import correcto

const categories = ['Todos', 'Collares', 'Anillos', 'Aretes', 'Pulseras'];

export default function CatalogScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [loading, setLoading] = useState(false);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  // aseguramos que products no es undefined
  const filteredProducts = (products || []).filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={() => navigation.navigate('Product', { product: item })}
    >
      <Card>
        {/* ahora sí: usamos la primera imagen del array */}
        <Card.Cover 
          source={
            typeof item.images[0] === 'string' 
              ? { uri: item.images[0] } 
              : item.images[0]
          } 
        />
        <Card.Content>
          <Title style={styles.cardTitle}>{item.name}</Title>
          <Paragraph>{item.price}</Paragraph>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Buscar joyas..."
        onChangeText={handleSearch}
        value={searchQuery}
        style={styles.searchbar}
      />
      <Surface style={styles.chipContainer}>
        {categories.map(category => (
          <Chip
            key={category}
            mode="flat"
            selected={selectedCategory === category}
            onPress={() => handleSelectCategory(category)}
            style={styles.chip}
          >
            {category}
          </Chip>
        ))}
      </Surface>
      {loading ? (
        <ActivityIndicator animating={true} size="large" style={styles.loader} />
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          nestedScrollEnabled   // evita el warning de ScrollView
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: 10 },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingVertical: 5,
    elevation: 2,
    backgroundColor: '#D4AF37',
  },
  chip: { margin: 4 },
  list: { paddingHorizontal: 5 },
  cardContainer: { flex: 1/2, margin: 5 },
  cardTitle: { fontSize: 14, lineHeight: 20 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
