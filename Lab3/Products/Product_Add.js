import React, { useState } from 'react';
import { View, TextInput, Alert, StyleSheet, ScrollView } from 'react-native';
import { Text, Button } from 'react-native-paper';

const Product_Add = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        description: description,
        price: price,
        discountPercentage: discountPercentage,
        rating: rating,
        stock: stock,
        brand: brand,
        category: category,
        images: images,
      }),
    })
      .then(res => res.json())
      .then((data) => console.log(data));
    Alert.alert('Add successful');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add a Product</Text>
      <Text style={styles.text}>Title:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />
      <Text style={styles.text}>Description:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
      />
      <Text style={styles.text}>Price:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />
      <Text style={styles.text}>Discount Percentage:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter discount percentage"
        value={discountPercentage}
        onChangeText={setDiscountPercentage}
        keyboardType="numeric"
      />
      <Text style={styles.text}>Rating:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter rating"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
      />
      <Text style={styles.text}>Stock:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter stock"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
      />
      <Text style={styles.text}>Brand:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter brand"
        value={brand}
        onChangeText={setBrand}
      />
      <Text style={styles.text}>Category:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter category"
        value={category}
        onChangeText={setCategory}
      />
      <Text style={styles.text}>Images </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter image URL(s)"
        value={images}
        onChangeText={setImages}
      />
      <Button style={styles.button} mode="contained" onPress={handleSubmit}>
        Submit
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: '#fff',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#373535ff',
  },
  text: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
    color: '#373535ff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  button :{
    marginBottom: 50,
  }
});

export default Product_Add;
