import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../screens/HomeScreen';
import OccasionSelectionScreen from '../screens/OccasionSelectionScreen';
import PersonalizationScreen from '../screens/PersonalizationScreen';
import StyleSelectionScreen from '../screens/StyleSelectionScreen';
import PreviewConfirmationScreen from '../screens/PreviewConfirmationScreen';
import DeliveryCompletionScreen from '../screens/DeliveryCompletionScreen';
import HowItWorksScreen from '../screens/HowItWorksScreen';

import { RootStackParamList } from '../types';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Create':
              iconName = focused ? 'gift' : 'gift-outline';
              break;
            default:
              iconName = 'help-circle-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#9ca3af',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Create"
        component={OccasionSelectionScreen}
        options={{ tabBarLabel: 'Create' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1a2e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabs} 
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HowItWorks"
        component={HowItWorksScreen}
        options={{ title: 'How It Works' }}
      />
      <Stack.Screen
        name="Occasion"
        component={OccasionSelectionScreen}
        options={{ title: 'Occasion' }}
      />
      <Stack.Screen
        name="Personalize"
        component={PersonalizationScreen}
        options={{ title: 'Personalize' }}
      />
      <Stack.Screen
        name="Style"
        component={StyleSelectionScreen}
        options={{ title: 'Style & Play' }}
      />
      <Stack.Screen
        name="Preview"
        component={PreviewConfirmationScreen}
        options={{ title: 'Preview' }}
      />
      <Stack.Screen
        name="Delivery"
        component={DeliveryCompletionScreen}
        options={{ title: 'Delivery' }}
      />
    </Stack.Navigator>
  );
}
