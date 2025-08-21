import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingSignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(name.trim() && username.trim() && email.trim() && password.trim());
  }, [name, username, email, password]);

  const handleSignUp = async () => {
    const [firstName, ...rest] = name.trim().split(' ');
    const lastName = rest.join(' ');

    const newUser = {
      firstName,
      lastName,
      username,
      email,
      password
    };

    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    await AsyncStorage.setItem('hasOnboarded', 'true');
    navigation.replace('Home');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.form}
      >
        <Text style={styles.title}>Sign up</Text>

        <TextInput
          style={styles.input}
          placeholder="Full name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />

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
          onPress={handleSignUp}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('OnboardingLogin')}>
          <Text style={styles.link}>Already have an account? Log in</Text>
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
