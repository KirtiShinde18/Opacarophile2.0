import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const UpcomingTrips = ({ trips }: any) => {
  const hasTrips = trips && trips.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Upcoming Trips</Text>
      </View>

      {hasTrips ? (
        <View style={styles.tripCard}>
          <Image source={{ uri: trips[0].image || 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800' }} style={styles.tripImage} />
          <View style={styles.tripContent}>
            <Text style={styles.tripDestination}>{trips[0].title || 'Paris, France'}</Text>
            <Text style={styles.tripDate}>
              <Ionicons name="calendar-outline" size={14} /> 12 Oct 2026 - 18 Oct 2026
            </Text>
            <View style={styles.countdownContainer}>
              <Ionicons name="timer-outline" size={16} color="#F59E0B" />
              <Text style={styles.countdownText}>90 Days Left</Text>
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View Itinerary</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={styles.emptyCard}
        >
          <View style={styles.iconCircle}>
            <Ionicons name="airplane-outline" size={32} color="#0EA5E9" />
          </View>
          <Text style={styles.emptyTitle}>No upcoming adventures yet</Text>
          <Text style={styles.emptySubtitle}>Time to plan your next escape!</Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore Packages</Text>
          </TouchableOpacity>
        </MotiView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  header: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    borderStyle: 'dashed',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
  },
  exploreButton: {
    backgroundColor: '#0EA5E9',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  exploreButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  tripCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  tripImage: {
    width: '100%',
    height: 120,
  },
  tripContent: {
    padding: 16,
  },
  tripDestination: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  tripDate: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 12,
  },
  countdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  countdownText: {
    color: '#D97706',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  viewButton: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
  }
});

export default UpcomingTrips;
