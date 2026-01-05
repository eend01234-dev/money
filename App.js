// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import SchoolSelectScreen from './screens/SchoolSelectScreen';
import HomeScreen from './screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* 로그인 화면 */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        {/* 학교 선택 화면 */}
        <Stack.Screen
          name="SchoolSelect"
          component={SchoolSelectScreen}
          options={{ title: '학교 선택' }}
        />

        {/* 홈 화면 */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '홈' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
