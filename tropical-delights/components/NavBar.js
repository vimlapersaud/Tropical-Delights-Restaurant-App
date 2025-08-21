import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

const APP_LOGO = require('../assets/logo.png');

export default function NavBar({ navigation, title, showBack = true, showLogo = false }) {
  const [avatarUri, setAvatarUri] = useState(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    AsyncStorage.getItem('user').then(raw => {
      if (!raw) return setAvatarUri(null);
      const user = JSON.parse(raw);
      setAvatarUri(user.avatar || null);
    });
  }, [isFocused]);

  return (
    <View style={styles.container}>
      {showBack ? (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-circle" size={28} color="#cf7d5a" />
        </TouchableOpacity>
      ) : (
        <View style={styles.spacer} />
      )}

      <View style={styles.center}>
        {showLogo ? (
          <Image source={APP_LOGO} style={styles.logo} />
        ) : (
          <Text style={styles.title}>{title}</Text>
        )}
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle-outline" size={32} color="#5a352c" />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: '#fee9d6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16
  },
  spacer: {
    width: 28
  },
  center: {
    flex: 1,
    alignItems: 'center'
  },
  title: {
    color: '#5a352c',
    fontSize: 20,
    fontWeight: 'bold'
  },
  logo: {
    width: 250,
    height: 100,
    resizeMode: 'contain'
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#5a352c'
  }
});
