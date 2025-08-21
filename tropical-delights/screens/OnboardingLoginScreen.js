import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingLoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(email.trim() && password.trim());
  }, [email, password]);

  const handleLogin = async () => {
    const storedUser = await AsyncStorage.getItem('user');
    if (!storedUser) {
      Alert.alert('No account found', 'Please sign up first.');
      return;
    }

    const user = JSON.parse(storedUser);
    if (user.email === email && user.password === password) {
      await AsyncStorage.setItem('hasOnboarded', 'true');
      navigation.replace('Home');
    } else {
      Alert.alert('Invalid login', 'Email or password is incorrect.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.form}
      >
        <Text style={styles.title}>Log in</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.button, !enabled && styles.disabled]}
          disabled={!enabled}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('OnboardingSignUp')}>
          <Text style={styles.link}>First time? Sign up</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fee9d6',
    padding: 20
  },
  logo: {
    width: 200,
    height: 100,
    alignSelf: 'center',
    marginTop: 50
  },
  form: {
    marginTop: 30
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5a352c',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#5a352c',
    borderRadius: 6,
    padding: 12,
    marginBottom: 15
  },
  button: {
    backgroundColor: '#cf7d5a',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center'
  },
  disabled: {
    backgroundColor: '#e0a78b'
  },
  buttonText: {
    color: '#fee9d6',
    fontWeight: 'bold'
  },
  link: {
    marginTop: 15,
    textAlign: 'center',
    color: '#5a352c',
    textDecorationLine: 'underline'
  }
});
