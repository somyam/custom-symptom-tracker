/**
 * Symptom Tracker App
 * A flexible health tracking application
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStackParamList } from './src/types';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import CreateSymptomScreen from './src/screens/CreateSymptomScreen';
import LogEntryScreen from './src/screens/LogEntryScreen';
import TimelineScreen from './src/screens/TimelineScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="CreateSymptom" component={CreateSymptomScreen} />
          <Stack.Screen name="LogEntry" component={LogEntryScreen} />
          <Stack.Screen name="Timeline" component={TimelineScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
