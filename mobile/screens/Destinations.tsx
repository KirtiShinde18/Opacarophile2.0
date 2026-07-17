import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text } from 'react-native-paper';
import { useGetTripsQuery } from './redux/trip.api';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';
import {
  SearchBar,
  CategoryChip,
  TripCard,
  SkeletonLoader,
  EmptyState,
} from './components';

const CATEGORIES = ['All', 'Beach', 'Mountain', 'Adventure', 'Culture', 'Solo', 'Road Trip'];

const Destinations = () => {
  const navigation = useNavigation<AppNavigation>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [likedTrips, setLikedTrips] = useState<Record<string, boolean>>({});

  // API Call
  const { data, isLoading, isFetching, refetch } = useGetTripsQuery();

  const handleRefresh = () => {
    refetch();
  };

  const toggleLike = (id: string) => {
    setLikedTrips((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const trips = data?.result || [];

  // Filter logic
  const filteredTrips = trips.filter((trip) => {
    const matchesSearch =
      trip.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.name?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      trip.categories?.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          My Journeys ✈️
        </Text>
        <Text style={styles.headerSubtitle}>
          Browse and relive beautiful wanderlust moments
        </Text>
      </View>

      {/* SEARCH */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search by title or country..." />

      {/* CATEGORIES */}
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <CategoryChip
              label={item}
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
        />
      </View>

      {/* TRIPS LIST */}
      {isLoading ? (
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={styles.tripsList}
          renderItem={() => <SkeletonLoader height={240} style={styles.skeletonItem} />}
        />
      ) : filteredTrips.length === 0 ? (
        <EmptyState
          title="No Trips Found"
          description="Try modifying your search or select a different category filter."
          icon="compass-outline"
        />
      ) : (
        <FlatList
          data={filteredTrips}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.tripsList}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={handleRefresh} colors={['#818CF8']} />
          }
          renderItem={({ item }) => (
            <TripCard
              trip={item}
              isLiked={!!likedTrips[item._id]}
              onLikePress={() => toggleLike(item._id)}
              onPress={() => navigation.navigate('TripDetails' as any, { tripId: item._id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Destinations;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 10,
  },
  headerTitle: {
    fontWeight: '800',
    color: '#1E1B4B',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  categoriesContainer: {
    marginVertical: 14,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  tripsList: {
    paddingBottom: 110,
  },
  skeletonItem: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 30,
  },
});