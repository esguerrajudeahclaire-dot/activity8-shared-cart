
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AppProvider } from './AppContext';
import ShopScreen from './ShopScreen';
import CartScreen from './CartScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#344B3A',
            },
            headerTintColor: 'white',
            tabBarActiveTintColor: '#344B3A',
            tabBarInactiveTintColor: 'gray',
          }}
        >
          <Tab.Screen
            name="Shop"
            component={ShopScreen}
          />

          <Tab.Screen
            name="Cart"
            component={CartScreen}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
