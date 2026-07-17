import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const DestinationCard = ({ item, onPress }: any) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'timing', duration: 500 }}
        style={styles.card}
      >
        <Image source={{ uri: item.coverImage || 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800' }} style={styles.image} />
        <View style={styles.bookmarkBadge}>
          <Ionicons name="bookmark-outline" size={16} color="#ffffff" />
        </View>
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <View style={styles.row}>
            <View style={styles.locationContainer}>
              <Ionicons name="location" size={12} color="#94A3B8" />
              <Text style={styles.locationText}>{item.country || 'Global'}</Text>
            </View>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={12} color="#F59E0B" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </View>
        </View>
      </MotiView>
    </TouchableOpacity>
  );
};

const PopularDestinations = ({ places, onPlacePress }: any) => {
  const displayPlaces = places && places.length > 0 ? places : [
    { _id: '1', title: 'Maldives Island', country: 'Maldives' },
    { _id: '2', title: 'Kyoto Temples', country: 'Japan' },
    { _id: '3', title: 'Swiss Alps', country: 'Switzerland' }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Popular Destinations</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList 
        data={displayPlaces}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => <DestinationCard item={item} onPress={() => onPlacePress && onPlacePress(item)} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  seeAll: {
    fontSize: 14,
    color: '#0EA5E9',
    fontWeight: '600',
  },
  card: {
    width: 200,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 6,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 4,
  }
});

export default PopularDestinations;
