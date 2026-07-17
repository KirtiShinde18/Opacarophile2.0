import { StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Provider, useDispatch } from 'react-redux'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'

import Feature1 from './screens/Feature1'
import Feature2 from './screens/Feature2'
import Feature3 from './screens/Feature3'
import Landing from './screens/Landing'
import TripDetails from './screens/TripDetails'
import PlaceDetails from './screens/PlaceDetails'
import AdminDashboard from './screens/AdminDashboard'
import AdminTripForm from './screens/AdminTripForm'
import AdminPlaceForm from './screens/AdminPlaceForm'

import reduxStore from './screens/redux/store'
import { hydrateCredentials } from './screens/redux/authSlice'
import AdminProfileForm from './screens/AdminProfileForm'
import DailyItineraryList from './screens/itinerary/DailyItineraryList'
import DayDetails from './screens/itinerary/DayDetails'

import { ClientAuthProvider } from './contexts/ClientAuthContext'
import ClientNavigator from './navigation/ClientNavigator'

const Stack = createNativeStackNavigator()

const AppContent = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const loggedIn = await AsyncStorage.getItem('isAdminLoggedIn')
        const token = await AsyncStorage.getItem('adminToken')
        const email = await AsyncStorage.getItem('adminEmail')

        if (loggedIn === 'true' && token && email) {
          dispatch(hydrateCredentials({ token, email }))
        }
      } catch (e) {
        console.warn('Failed to load auth credentials from storage:', e)
      }
    }
    loadAuth()
  }, [dispatch])

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="fe1" component={Feature1} />
        <Stack.Screen name="fe2" component={Feature2} />
        <Stack.Screen name="fe3" component={Feature3} />
        <Stack.Screen name="landing" component={Landing} />
        <Stack.Screen name="TripDetails" component={TripDetails} />
        <Stack.Screen name="PlaceDetails" component={PlaceDetails} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="AdminTripForm" component={AdminTripForm} />
        <Stack.Screen name="AdminPlaceForm" component={AdminPlaceForm} />
        <Stack.Screen name="AdminProfileForm" component={AdminProfileForm} />
        <Stack.Screen name="DailyItineraryList" component={DailyItineraryList} />
        <Stack.Screen name="DayDetails" component={DayDetails} />
        <Stack.Screen name="ClientFlow" component={ClientNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

const App = () => {
  return (
    <SafeAreaProvider>
      <Provider store={reduxStore}>
        <PaperProvider>
          <ClientAuthProvider>
            <AppContent />
          </ClientAuthProvider>
        </PaperProvider>
      </Provider>
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})