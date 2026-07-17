import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, View } from 'react-native';

import { ClientAuthContext } from '../contexts/ClientAuthContext';
import CustomTabBar from '../screens/client/components/BottomNavigation';

// Screens
import ClientLogin from '../screens/client/ClientLogin';
import ClientRegister from '../screens/client/ClientRegister';
import ClientHome from '../screens/client/ClientHome';
import ClientProfile from '../screens/client/ClientProfile';
import EditProfile from '../screens/client/EditProfile';
import ChangePassword from '../screens/client/ChangePassword';

// Tab Screens (Placeholders)
import Explore from '../screens/client/tabs/Explore';
import Bookings from '../screens/client/tabs/Bookings';
import Wishlist from '../screens/client/tabs/Wishlist';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const ClientTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={ClientHome} />
      <Tab.Screen name="Explore" component={Explore} />
      <Tab.Screen name="Bookings" component={Bookings} />
      <Tab.Screen name="Wishlist" component={Wishlist} />
      <Tab.Screen name="Profile" component={ClientProfile} />
    </Tab.Navigator>
  );
};

const ClientNavigator = () => {
  const { token, isLoading } = useContext(ClientAuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        // Client Stack
        <>
          <Stack.Screen name="ClientTabs" component={ClientTabNavigator} />
          {/* Profile inner screens */}
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="ChangePassword" component={ChangePassword} />
        </>
      ) : (
        // Auth Stack
        <>
          <Stack.Screen name="ClientLogin" component={ClientLogin} />
          <Stack.Screen name="ClientRegister" component={ClientRegister} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default ClientNavigator;
