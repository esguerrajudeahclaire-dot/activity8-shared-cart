
import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import { AppContext } from './AppContext';

export default function ShopScreen() {
  const { addToCart, loading, setLoading } = useContext(AppContext);

  const products = [
    { id: '1', name: 'Flower Bouquet', price: 500 },
    { id: '2', name: 'Teddy Bear', price: 300 },
    { id: '3', name: 'Gift Box', price: 200 }
  ];

  const handleAdd = (product) => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      addToCart(product);
      setLoading(false);
      Alert.alert('Added!', 'Product added to cart.');
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Our Shop</Text>
      <Text style={styles.subtitle}>Choose your products</Text>

      {loading && (
        <Text style={styles.loadingText}>Saving...</Text>
      )}

      {products.map((product) => (
        <View style={styles.product} key={product.id}>
          <View>
            <Text style={styles.productName}>
              {product.name}
            </Text>

            <Text style={styles.price}>
              ₱{product.price}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            disabled={loading}
            onPress={() => handleAdd(product)}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Saving...' : 'Add'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344B3A'
  },
  subtitle: {
    color: '#777',
    marginBottom: 20
  },
  loadingText: {
    color: '#344B3A',
    fontWeight: 'bold',
    marginBottom: 15
  },
  product: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  price: {
    color: '#344B3A',
    marginTop: 5
  },
  button: {
    backgroundColor: '#344B3A',
    padding: 12,
    borderRadius: 8
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
