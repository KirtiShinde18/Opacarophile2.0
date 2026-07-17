// rnfes

import React from 'react'
import {
  ImageBackground,
  StyleSheet,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button, Text } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigations'

const Feature2 = () => {
  const { navigate } = useNavigation<AppNavigation>()

  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/59/b7/29/59b729725d79761f67d2cec12c44a533.jpg',
      }}
      style={styles.container}
    >
      <SafeAreaView style={styles.overlay}>
        <View />

        <View style={styles.card}>
          <Text variant="headlineLarge" style={styles.title}>
            Itineraries Unveiled 🗺️
          </Text>
          
          <Text variant="bodyLarge" style={styles.subtitle}>
            Discover the itineraries behind my adventures and explore the destinations I've carefully planned and experienced.
          </Text>

          <View style={styles.buttons}>
            <Button
              mode="contained-tonal"
              onPress={() => navigate('fe1')}
              style={styles.backBtn}
            >
              Back
            </Button>

            <Button
              mode="contained"
              onPress={() => navigate('fe3')}
              style={styles.nextBtn}
            >
              Next →
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

export default Feature2

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: 20,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 25,
    borderRadius: 30,
    marginBottom: 30,
  },

  title: {
    fontFamily: 'WindSong_500Medium',
    fontSize: 25,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 55,
  },

  subtitle: {
    color: '#F2F2F2',
    lineHeight: 28,
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
  },

  backBtn: {
    width: '35%',
    borderRadius: 15,
  },

  nextBtn: {
    width: '55%',
    borderRadius: 15,
  },
})