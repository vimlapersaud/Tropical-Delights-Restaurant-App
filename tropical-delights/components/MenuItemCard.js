import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function MenuItemCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <Image source={item.image} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2
  },
  info: { flex: 1, padding: 10 },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5a352c'
  },
  desc: {
    fontSize: 12,
    color: '#5a352c',
    marginVertical: 4
  },
  price: {
    fontSize: 14,
    color: '#5a352c'
  },
  image: {
    width: 90,
    height: 90
  }
});
