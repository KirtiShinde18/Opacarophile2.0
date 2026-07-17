import React, { useState, useRef } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  RefreshControl,
  Image,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Avatar, Card, FAB } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useGetTripsQuery } from './redux/trip.api';
import { useGetPlacesQuery } from './redux/place.api';
import { useGetProfileQuery } from './redux/profile.api';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';
import { useSelector } from 'react-redux';
import { LoginModal } from './LoginModal';
import {
  SearchBar,
  StatsCard,
  HeroCarousel,
  TripCard,
  SkeletonLoader,
  EmptyState,
} from './components';
import ClientPortalButton from './client/components/ClientPortalButton';

const { width } = Dimensions.get('window');

const Home = () => {
  const navigation = useNavigation<AppNavigation>();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loginVisible, setLoginVisible] = useState(false);

  // Secret Gestures counters
  const avatarTapCount = useRef(0);
  const titleTapCount = useRef(0);

  // Redux Auth State
  const { isLoggedIn } = useSelector((state: any) => state.auth);

  // APIs
  const { data: tripsData, isLoading: tripsLoading, refetch: refetchTrips } = useGetTripsQuery();
  const { data: placesData, isLoading: placesLoading, refetch: refetchPlaces } = useGetPlacesQuery();
  const { data: profileData, isLoading: profileLoading, refetch: refetchProfile } = useGetProfileQuery();

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetchTrips(), refetchPlaces(), refetchProfile()]);
    setRefreshing(false);
  };

  const trips = tripsData?.result || [];
  const places = placesData?.result || [];
  const profile = profileData?.result?.[0];

  // Dynamic Stats Calculations
  const totalTripsCount = trips.length;
  const totalPlacesCount = places.length;

  // Extract unique countries
  const countriesSet = new Set<string>();
  trips.forEach((t) => {
    if (t.name) {
      countriesSet.add(t.name.trim());
    }
  });
  const visitedCountriesCount = countriesSet.size;

  // Filtered trips (for Search)
  const filteredTrips = trips.filter((trip) =>
    trip.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Secret Triggers Handlers
  const handleAvatarTap = () => {
    avatarTapCount.current += 1;
    if (avatarTapCount.current >= 7) {
      avatarTapCount.current = 0;
      setLoginVisible(true);
    }
    // Reset tap count after 3 seconds of inactivity
    setTimeout(() => {
      avatarTapCount.current = 0;
    }, 3000);
  };

  const handleTitleTap = () => {
    titleTapCount.current += 1;
    if (titleTapCount.current >= 3) {
      titleTapCount.current = 0;
      setLoginVisible(true);
    }
    // Reset tap count after 2 seconds
    setTimeout(() => {
      titleTapCount.current = 0;
    }, 2000);
  };

  const handleLongPressLogo = () => {
    setLoginVisible(true);
  };

  const isLoading = tripsLoading || placesLoading || profileLoading;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#818CF8']} />
        }
      >
        {/* HEADER SECTION (GREETINGS & PROFILE) */}
        <LinearGradient colors={['#E9D5FF', '#C7D2FE', '#F8F7FC']} style={styles.headerGradient}>
          <View style={styles.headerRow}>
            <View>
              {/* Long press greeting text (5 seconds) to trigger modal */}
              <TouchableOpacity activeOpacity={1} onLongPress={handleLongPressLogo} delayLongPress={5000}>
                <Text style={styles.greetingText}>Hello, Explorer! 👋🏻</Text>
              </TouchableOpacity>
              {/* Triple tap title to trigger modal */}
              <TouchableWithoutFeedback onPress={handleTitleTap}>
                <Text variant="headlineSmall" style={styles.userName}>
                  {profile?.name || 'Travel Diaries'}
                </Text>
              </TouchableWithoutFeedback>
            </View>

            {/* 7-taps profile image to trigger modal */}
            <TouchableOpacity onPress={handleAvatarTap} activeOpacity={0.9}>
              <Avatar.Image
                size={55}
                source={{
                  uri: profile?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
                }}
                style={styles.avatarBorder}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.bioText} numberOfLines={2}>
            "{profile?.caption || 'Opacarophile: A lover of sunsets. Traveling the world, one screen at a time.'}"
          </Text>
        </LinearGradient>

        {/* SEARCH BAR */}
        <View style={styles.searchOffset}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        </View>

        {isLoading ? (
          <View style={styles.loaderContainer}>
            <SkeletonLoader height={70} style={styles.skeletonSpacing} />
            <SkeletonLoader height={240} style={styles.skeletonSpacing} />
            <SkeletonLoader height={150} style={styles.skeletonSpacing} />
          </View>
        ) : (
          <>
            {/* STATS SECTION */}
            <View style={styles.statsRow}>
              <StatsCard count={visitedCountriesCount} label="Countries" icon="globe-outline" colors={['#F8F7FC', '#E9D5FF']} />
              <StatsCard count={totalTripsCount} label="Trips" icon="navigate-outline" colors={['#F8F7FC', '#C7D2FE']} />
              <StatsCard count={totalPlacesCount} label="Places" icon="sparkles-outline" colors={['#F8F7FC', '#E9D5FF']} />
            </View>

            {searchQuery.length > 0 ? (
              <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>🔍 Search Results ({filteredTrips.length})</Text>
                {filteredTrips.length === 0 ? (
                  <EmptyState title="No results found" description="Try searching for a different destination." />
                ) : (
                  filteredTrips.map((trip) => (
                    <TripCard
                      key={trip._id}
                      trip={trip}
                      onPress={() => navigation.navigate('TripDetails' as any, { tripId: trip._id })}
                    />
                  ))
                )}
              </View>
            ) : (
              <>
                {/* FEATURED TRIPS CAROUSEL */}
                <View style={styles.sectionContainer}>
                  <Text style={styles.sectionTitle}>✨ Featured Journeys</Text>
                  {trips.length === 0 ? (
                    <EmptyState title="No trips available" description="Start by adding your first trip on the server." />
                  ) : (
                    <HeroCarousel
                      trips={trips}
                      onPressTrip={(trip) =>
                        navigation.navigate('TripDetails' as any, { tripId: trip._id })
                      }
                    />
                  )}
                </View>

                {/* POPULAR PLACES HORIZONTAL LIST */}
                <View style={styles.sectionContainer}>
                  <View style={styles.sectionHeaderRow}>
                    <Text style={styles.sectionTitle}>🌍 Popular Destinations</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Destinations' as any)}>
                      <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                  </View>
                  {places.length === 0 ? (
                    <EmptyState title="No places yet" description="Add places to explore itinerary details." />
                  ) : (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
                      {places.slice(0, 5).map((place) => (
                        <TouchableOpacity
                          key={place._id}
                          style={styles.popularCard}
                          onPress={() => navigation.navigate('PlaceDetails' as any, { placeId: place._id })}
                          activeOpacity={0.9}
                        >
                          <Card style={styles.popularCardInner}>
                            <Card.Cover source={{ uri: place.coverImage }} style={styles.popularCardImage} />
                            <Card.Content style={styles.popularCardContent}>
                              <Text style={styles.popularTitle} numberOfLines={1}>
                                {place.title}
                              </Text>
                              <Text style={styles.popularMeta}>🌤️ {place.bestTime}</Text>
                            </Card.Content>
                          </Card>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}
                </View>

                {/* RECENTLY ADDED TRIPS */}
                <View style={styles.sectionContainer}>
                  <Text style={styles.sectionTitle}>📸 Recently Added Trips</Text>
                  {trips.length === 0 ? (
                    <EmptyState title="No trips" description="Upload trips to view your travel feed." />
                  ) : (
                    trips.slice().reverse().slice(0, 3).map((trip) => (
                      <TripCard
                        key={trip._id}
                        trip={trip}
                        onPress={() => navigation.navigate('TripDetails' as any, { tripId: trip._id })}
                      />
                    ))
                  )}
                </View>
              </>
            )}
          </>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FLOATING ACTION BUTTON FOR LOGGED IN ADMIN */}
      {isLoggedIn && (
        <FAB
          icon="cog"
          style={styles.fab}
          color="#fff"
          onPress={() => navigation.navigate('AdminDashboard' as any)}
        />
      )}

      {/* NEW ANIMATED CLIENT PORTAL BUTTON */}
      <ClientPortalButton onPress={() => navigation.navigate('ClientFlow' as any)} />

      {/* HIDDEN LOGIN MODAL */}
      <LoginModal
        visible={loginVisible}
        onClose={() => setLoginVisible(false)}
        onLoginSuccess={() => navigation.navigate('AdminDashboard' as any)}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  headerGradient: {
    paddingTop: 30,
    paddingBottom: 45,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  greetingText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '600',
  },
  userName: {
    fontFamily: 'WindSong_500Medium',
    // fontWeight: 'bold',
    color: '#1E1B4B',
    marginTop: 2,
  },
  avatarBorder: {
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#E5E7EB',
  },
  bioText: {
    marginTop: 15,
    fontSize: 14,
    color: '#4B5563',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  searchOffset: {
    marginTop: -25,
    zIndex: 10,
  },
  loaderContainer: {
    padding: 20,
  },
  skeletonSpacing: {
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionContainer: {
    marginTop: 28,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E1B4B',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  seeAllText: {
    color: '#6366F1',
    fontWeight: 'bold',
    fontSize: 14,
  },
  horizontalScroll: {
    paddingLeft: 20,
    paddingBottom: 10,
  },
  popularCard: {
    marginRight: 16,
    width: 170,
  },
  popularCardInner: {
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
  },
  popularCardImage: {
    height: 120,
  },
  popularCardContent: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  popularTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  popularMeta: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 90,
    backgroundColor: '#6366F1',
    borderRadius: 28,
  },
  clientFab: {
    position: 'absolute',
    margin: 16,
    left: 0,
    bottom: 90,
    backgroundColor: '#10B981',
    borderRadius: 28,
  },
});