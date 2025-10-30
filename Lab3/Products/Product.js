import React, { useState, useEffect } from 'react';
import { Button, Text } from 'react-native-paper';
import { StatusBar, StyleSheet, useColorScheme, View, FlatList, Image } from 'react-native';
const Product = () => {
  const [data, setData] = useState([]);
  const filePath = 'https://dummyjson.com/products/';

  useEffect(() => {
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
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardImage}>
        <Image source={{ uri: item.images[0] }} style={styles.image} />
      </View>
      <View style={styles.cardText}>
        <Text style={styles.text}>Title: {item.title}</Text>
        <Text style={styles.text}>Description: {item.description}</Text>
        <Text style={styles.text}>Price: ${item.price}</Text>
        <Text style={styles.discount}>
          Discount: ({item.discountPercentage}%)
        </Text>
        <Text style={styles.text}>Rating: {item.rating}</Text>
        <Text style={styles.text}>Stock: {item.stock}</Text>
        <Text style={styles.text}>Brand: {item.brand}</Text>
        <Text style={styles.text}>Category: {item.category}</Text>
        <View style={styles.buttonRow}>
          <Button labelStyle={{ fontSize: 10 }} mode="contained" style={styles.button}>DETAIL
          </Button>
          <Button labelStyle={{ fontSize: 10 }} mode="contained" style={styles.button}>ADD
          </Button>
          <Button labelStyle={{ fontSize: 10 }} mode="contained" style={styles.button}>DELETE
          </Button>
        </View>
      </View>
    </View>
  );
  return (
    <FlatList
      style={styles.container}
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
    />
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0ddddff',
  },
  card: {
    flexDirection: 'row',
    marginBottom: 10,
    width: '100%',
    backgroundColor: '#e2f8d8ff',
  },
  cardImage: {
    width: '25%',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  buttonRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardText: {
    width: '75%',
    padding: 20,
    flexDirection: 'column',
  },
  button: {
    backgroundColor: '#072aa7ff',
    width: 90,
    padding: -10,
  },
  backButton: {
    margin: 10,
    backgroundColor: '#072aa7ff',
  },
  text: { color: '#373535ff' },
  discount: { color: '#39a707ff' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
  },
});
export default Product;
