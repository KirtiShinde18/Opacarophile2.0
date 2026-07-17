import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

import Home from './Home';
import About from './About';
import Destinations from './Destinations';
import Places from './Places';
import Contact from './Contact';

const Tab = createBottomTabNavigator();

const Landing = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          left: 15,
          right: 15,
          bottom: 20,
          height: 72,
          borderRadius: 35,
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 15,
          shadowOffset: {
            width: 0,
            height: 6,
          },
        },
        tabBarIcon: ({ focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'About':
              iconName = focused ? 'person-circle' : 'person-circle-outline';
              break;
            case 'Destinations':
              iconName = focused ? 'airplane' : 'airplane-outline';
              break;
            case 'Places':
              iconName = focused ? 'camera' : 'camera-outline';
              break;
            case 'Contact':
              iconName = focused ? 'mail' : 'mail-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return (
            <LinearGradient
              colors={
                focused
                  ? ['#E9D5FF', '#C7D2FE'] // purple-200 -> indigo-200
                  : ['transparent', 'transparent']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name={iconName}
                size={22}
                color={focused ? '#1E1B4B' : '#94A3B8'}
              />
            </LinearGradient>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Destinations" component={Destinations} />
      <Tab.Screen name="Places" component={Places} />
      <Tab.Screen name="About" component={About} />
      <Tab.Screen name="Contact" component={Contact} />
    </Tab.Navigator>
  );
};

export default Landing;