import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';

const OfferCard = ({ title, code, colors, index }: any) => {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', delay: index * 100 }}
      style={styles.cardContainer}
    >
      <TouchableOpacity activeOpacity={0.9}>
        <LinearGradient colors={colors} style={styles.card} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.codeContainer}>
              <Text style={styles.codeText}>Code: {code}</Text>
            </View>
          </View>
          <View style={styles.circles}>
            <View style={[styles.circle, styles.circle1]} />
            <View style={[styles.circle, styles.circle2]} />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </MotiView>
  );
};

const SpecialOffers = () => {
  const offers = [
    { id: '1', title: '20% OFF Early Bird', code: 'EARLY20', colors: ['#0EA5E9', '#3B82F6'] },
    { id: '2', title: 'Weekend Escape', code: 'WKND15', colors: ['#F97316', '#EF4444'] },
    { id: '3', title: 'Family Package', code: 'FAM30', colors: ['#10B981', '#059669'] },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Special Offers</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
        {offers.map((offer, index) => (
          <OfferCard key={offer.id} {...offer} index={index} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  cardContainer: {
    marginRight: 16,
    width: 260,
  },
  card: {
    borderRadius: 20,
    height: 120,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  content: {
    padding: 20,
    justifyContent: 'center',
    height: '100%',
    zIndex: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  codeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  codeText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  circles: {
    position: 'absolute',
    right: -20,
    top: -20,
    zIndex: 1,
  },
  circle: {
    position: 'absolute',
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle1: {
    width: 120,
    height: 120,
    right: 0,
    top: 0,
  },
  circle2: {
    width: 80,
    height: 80,
    right: 40,
    top: 40,
  }
});

export default SpecialOffers;
