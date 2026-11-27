
import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function CartScreen() {
  const { cart, setCart } = useContext(AppContext);

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>
      <Text style={styles.subtitle}>Your selected products</Text>

      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        cart.map((item, index) => (
          <View style={styles.cartItem} key={index}>
            <View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>₱{item.price}</Text>
            </View>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeItem(item.id)}
            >
              <Text style={styles.buttonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <Text style={styles.total}>Total: ₱{total}</Text>
      <Text style={styles.itemCount}>
  Total Items: {cart.length}
</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    itemCount: {
  fontSize: 16,
  color: '#777',
  marginTop: 10,
  textAlign: 'right'
},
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
  cartItem: {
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
  removeButton: {
    backgroundColor: '#C65B5B',
    padding: 10,
    borderRadius: 8
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#344B3A',
    marginTop: 20,
    textAlign: 'right'
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30
  }
});
