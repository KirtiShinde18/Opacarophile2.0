import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const TravelTips = () => {
  return (
    <MotiView 
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.header}>
          <Ionicons name="bulb" size={24} color="#F59E0B" />
          <Text style={styles.title}>Daily Travel Tip</Text>
        </View>
        <Text style={styles.tipText}>
          Always carry a reusable water bottle. It saves money and reduces plastic waste while exploring beautiful destinations! 🌍💧
        </Text>
      </View>
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 40, // Extra margin at the bottom before tabs
  },
  card: {
    backgroundColor: '#FFFBEB',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D97706',
    marginLeft: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 22,
  }
});

export default TravelTips;
