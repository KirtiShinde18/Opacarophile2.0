// rnfes

import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';

const Feature3 = () => {
  const { navigate } = useNavigation<AppNavigation>();

  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/5e/84/c9/5e84c9fbf878f2b52230d7cf3f6ecf9e.jpg',
      }}
      style={styles.container}
    >
      <SafeAreaView style={styles.overlay}>
        <View style={styles.ticket}>
          <Text style={styles.stamp}>✈️ OPACAROPHILE</Text>

          <Text variant="headlineLarge" style={styles.title}>
            🌸 Ready For The Journey? 🌴
          </Text>

          <Text style={styles.subtitle}>
            Explore destinations, discover my itineraries, and experience the stories behind every adventure.
          </Text>

          <View style={styles.divider} />

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => navigate('landing')}
          >
            Start Exploring 🌍
          </Button>

          <Button
            mode="text"
            onPress={() => navigate('fe2')}
          >
            ← Previous
          </Button>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Feature3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    padding: 20,
  },

  ticket: {
    width: '100%',
    backgroundColor: '#FFFDF8',
    borderRadius: 30,
    padding: 30,
    elevation: 8,
  },

  stamp: {
    alignSelf: 'flex-end',
    color: '#8B5E3C',
    fontWeight: '700',
    marginBottom: 20,
  },

  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#222',
    fontFamily: 'WindSong_500Medium',
    fontSize: 25,
    lineHeight: 55,
  },

  subtitle: {
    textAlign: 'center',
    color: '#666',
    lineHeight: 26,
    fontSize: 16,
  },

  divider: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#D6D6D6',
    marginVertical: 30,
  },

  button: {
    borderRadius: 16,
    paddingVertical: 5,
  },
});