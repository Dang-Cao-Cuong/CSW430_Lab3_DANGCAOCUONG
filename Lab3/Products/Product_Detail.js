import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';

const Product_Detail = (  ) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const filePath = `https://dummyjson.com/products/2`;

  useEffect(() => {
    setLoading(true);
    fetch(filePath)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#072aa7ff" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text>Failed to load product details</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        {data.images && data.images.length > 0 && (
          <Card.Cover source={{ uri: data.images[0] }} />
        )}
        <Card.Content>
          <Text variant="titleLarge" style={styles.title}>
           Title: {data.title}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Description: {data.description}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Price: ${data.price}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Discount: {data.discountPercentage}%
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Rating: {data.rating}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Stock: {data.stock}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Brand: {data.brand}
          </Text>
          <Text variant="bodyMedium" style={styles.text}>
            Category: {data.category}
          </Text>
        </Card.Content>
        <View style={styles.buttonContainer}>
          <Button mode="contained" style={styles.button} onPress={() => {}}>
            Delete
          </Button>
          <Button mode="contained" style={styles.button} onPress={() => {}}>
            Cancel
          </Button>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  title: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  text: {
    marginVertical: 4,
    color: '#373535ff',
  },  
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button:{
    margin:5
  }
});

export default Product_Detail;
