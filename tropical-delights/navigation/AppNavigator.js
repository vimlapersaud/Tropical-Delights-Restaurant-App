import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingLoginScreen from '../screens/OnboardingLoginScreen';
import OnboardingSignUpScreen from '../screens/OnboardingSignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ hasOnboarded }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!hasOnboarded && (
        <>
          <Stack.Screen
            name="OnboardingLogin"
            component={OnboardingLoginScreen}
          />
          <Stack.Screen
            name="OnboardingSignUp"
            component={OnboardingSignUpScreen}
          />
        </>
      )}

      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}