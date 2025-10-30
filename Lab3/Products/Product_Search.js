import React, { useState } from 'react';
import { View, TextInput, StyleSheet, FlatList } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';

const renderItem = ({ item }) => (
  <Card>
    <Card.Cover source={{ uri: item.images[0] }} />
    <Card.Content>
      <Text variant="titleLarge">Title: {item.title}</Text>
      <Text variant="bodyMedium">Description: {item.description}</Text>
      <Text variant="bodyMedium">Price: ${item.price}</Text>
      <Text variant="bodyMedium">Discount: {item.discountPercentage} %</Text>
      <Text variant="bodyMedium">Rating: {item.rating}</Text>
      <Text variant="bodyMedium">Stock: {item.stock}</Text>
      <Text variant="bodyMedium">Brand: {item.brand}</Text>
      <Text variant="bodyMedium">Category: {item.category}</Text>
    </Card.Content>    
  </Card>
);

const ProductSearch = () => {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  let filePath = 'https://dummyjson.com/products';

  const searchProduct = () => {
    if (value != '')
      filePath = 'https://dummyjson.com/products/search?q=' + value;
    fetch(filePath)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(d => {
        setData(d.products);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  };
  return (
    <View style={styles.container}>
      <Text>Search Products</Text>
      <TextInput
        value={value}
        onChangeText={text => setValue(text)}
        placeholder="Enter product name"
      />
      <Button mode="contained" onPress={searchProduct}>
        Search
      </Button>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: '#fff',
    marginBottom: 30,
  },
});
export default ProductSearch;
