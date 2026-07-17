// rnfes

import React from 'react';
import {
  StyleSheet,
  View,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import {
  WindSong_400Regular,
  WindSong_500Medium,
} from '@expo-google-fonts/windsong';
import { AppNavigation } from '../types/Navigations';

const Feature1 = () => {
  const { navigate } = useNavigation<AppNavigation>();

  const [fontsLoaded] = useFonts({
    WindSong_400Regular,
    WindSong_500Medium,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/f2/09/a5/f209a57309f1eebcf0f46948baa9295d.jpg',
      }}
      style={styles.container}
    >
      <SafeAreaView style={styles.overlay}>
        <View />

        <View style={styles.card}>
          <Text style={styles.title}>
            Explore My Travel Story ✈️
          </Text>

          <Text variant="bodyLarge" style={styles.subtitle}>
            Discover the places I've explored, relive unforgettable memories,
            and follow my journey around the world 🗺️.
          </Text>

          <View style={styles.buttonContainer}>
            <Button
              mode="contained-tonal"
              onPress={() => navigate('landing')}
              style={styles.skipBtn}
            >
              Skip
            </Button>

            <Button
              mode="contained"
              onPress={() => navigate('fe2')}
              style={styles.nextBtn}
            >
              Next →
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Feature1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 30,
    padding: 25,
    marginBottom: 30,
  },

  title: {
    fontFamily: 'WindSong_500Medium',
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 55,
  },

  subtitle: {
    color: '#F3F3F3',
    textAlign: 'center',
    lineHeight: 28,
    fontSize: 16,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
  },

  skipBtn: {
    width: '35%',
    borderRadius: 15,
  },

  nextBtn: {
    width: '55%',
    borderRadius: 15,
  },
});