import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text } from 'react-native-paper';
import { useGetPlacesQuery } from './redux/place.api';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';
import {
  SearchBar,
  CategoryChip,
  PlaceCard,
  SkeletonLoader,
  EmptyState,
} from './components';

const CATEGORIES = ['All', 'Sunset', 'Cafe', 'Nature', 'Historic', 'Beach', 'Museum'];

const Places = () => {
  const navigation = useNavigation<AppNavigation>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // API Call
  const { data, isLoading, isFetching, refetch } = useGetPlacesQuery();

  const handleRefresh = () => {
    refetch();
  };

  const places = data?.result || [];

  // Filtering
  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.caption?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      place.categories?.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      place.mood?.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Scenic Places 📸
        </Text>
        <Text style={styles.headerSubtitle}>
          A curated collection of beautiful spots & aesthetic highlights
        </Text>
      </View>

      {/* SEARCH */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search spot or country..." />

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

      {/* PLACES GRID */}
      {isLoading ? (
        <ScrollView contentContainerStyle={styles.loaderScroll}>
          <View style={styles.loaderRow}>
            <View style={styles.loaderCol}>
              <SkeletonLoader height={220} style={styles.skeletonItem} />
              <SkeletonLoader height={180} style={styles.skeletonItem} />
            </View>
            <View style={styles.loaderCol}>
              <SkeletonLoader height={180} style={styles.skeletonItem} />
              <SkeletonLoader height={220} style={styles.skeletonItem} />
            </View>
          </View>
        </ScrollView>
      ) : filteredPlaces.length === 0 ? (
        <EmptyState
          title="No Spots Found"
          description="Try broadening your search or choosing a different filter tag."
          icon="camera-outline"
        />
      ) : (
        <FlatList
          data={filteredPlaces}
          numColumns={2}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.gridContainer}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={handleRefresh} colors={['#818CF8']} />
          }
          renderItem={({ item }) => (
            <PlaceCard
              place={item}
              onPress={() => navigation.navigate('PlaceDetails' as any, { placeId: item._id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Places;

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
  gridContainer: {
    paddingHorizontal: 12,
    paddingBottom: 110,
  },
  loaderScroll: {
    paddingHorizontal: 16,
  },
  loaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loaderCol: {
    width: '48%',
  },
  skeletonItem: {
    borderRadius: 28,
    marginBottom: 12,
  },
});
