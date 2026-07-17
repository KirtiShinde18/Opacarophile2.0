import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const WeatherCard = ({ destination = "Paris, France" }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Current Weather</Text>
      
      <MotiView
        from={{ opacity: 0, translateY: 10 }}
        animate={{ opacity: 1, translateY: 0 }}
        style={styles.cardContainer}
      >
        <LinearGradient colors={['#38BDF8', '#0284C7']} style={styles.card}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.destination}>{destination}</Text>
              <Text style={styles.status}>Sunny & Clear</Text>
            </View>
            <Ionicons name="sunny" size={48} color="#FEF08A" style={styles.weatherIcon} />
          </View>
          
          <View style={styles.bottomRow}>
            <Text style={styles.temp}>24°C</Text>
            <View style={styles.details}>
              <View style={styles.detailItem}>
                <Ionicons name="water-outline" size={14} color="#ffffff" />
                <Text style={styles.detailText}> 45%</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="leaf-outline" size={14} color="#ffffff" />
                <Text style={styles.detailText}> 12 km/h</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 16,
  },
  cardContainer: {
    borderRadius: 24,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 6,
  },
  card: {
    padding: 24,
    borderRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  destination: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
    color: '#E0F2FE',
  },
  weatherIcon: {
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  temp: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffffff',
    lineHeight: 48,
  },
  details: {
    flexDirection: 'row',
    gap: 16,
    paddingBottom: 6,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  }
});

export default WeatherCard;
