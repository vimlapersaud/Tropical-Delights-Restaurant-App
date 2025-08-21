import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function HeroSection() {
  return (
    <View style={styles.hero}>
      <View style={styles.text}>
        <Text style={styles.heading}>Tropical Delights</Text>
        <Text style={styles.subheading}>Georgetown, Guyana</Text>
        <Text style={styles.about}>
          We serve authentic Guyanese cuisine blending local spices,
          fresh produce, and coastal flavors for a taste of home.
        </Text>
      </View>
      <Image source={require('../assets/hero.jpg')} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: 'row',
    backgroundColor: '#cf7d5a',
    padding: 20
  },
  text: { flex: 1, paddingRight: 10 },
  heading: {
    fontSize: 24,
    color: '#5a352c',
    fontWeight: 'bold'
  },
  subheading: {
    fontSize: 16,
    color: '#5a352c',
    marginVertical: 6
  },
  about: {
    fontSize: 14,
    color: '#5a352c',
    lineHeight: 18
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8
  }
});