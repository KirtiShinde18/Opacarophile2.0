import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Linking,
  Share
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Card } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useGetPlacesQuery } from './redux/place.api';
import { useGetTripsQuery } from './redux/trip.api';
import { SkeletonLoader, TripCard } from './components';

const { width } = Dimensions.get('window');

const PlaceDetails = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { placeId } = route.params || {};

  // APIs
  const { data: placesData, isLoading: placeLoading } = useGetPlacesQuery();
  const { data: tripsData } = useGetTripsQuery();

  const place = placesData?.result?.find((p) => p._id === placeId);
  const trips = tripsData?.result || [];

  // Filter related trips (same country or similar category)
  const relatedTrips = trips.filter((t) => {
    if (!place) return false;
    const placeName = place.name?.toLowerCase() || '';
    const tripName = t.name?.toLowerCase() || '';
    const placeCat = place.categories?.toLowerCase() || '';
    const tripCat = t.categories?.toLowerCase() || '';

    return tripName.includes(placeName) || placeName.includes(tripName) || tripCat.includes(placeCat);
  });

  const handleShare = async () => {
    if (!place) return;
    try {
      await Share.share({
        message: `Take a look at this beautiful spot: ${place.title} in ${place.name}! 🗺️`,
        url: place.instaURL || place.locationURL,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpenMap = () => {
    if (place?.locationURL && place.locationURL.startsWith('http')) {
      Linking.openURL(place.locationURL).catch((err) => console.error("Couldn't load map", err));
    } else {
      console.warn("Invalid map URL:", place?.locationURL);
    }
  };

  const handleOpenInsta = () => {
    if (place?.instaURL && place.instaURL.startsWith('http')) {
      Linking.openURL(place.instaURL).catch((err) => console.error("Couldn't load Instagram", err));
    } else {
      console.warn("Invalid Instagram URL:", place?.instaURL);
    }
  };

  if (placeLoading || !place) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <SkeletonLoader height={320} style={{ borderRadius: 0 }} />
        <View style={{ padding: 20 }}>
          <SkeletonLoader height={40} style={{ marginBottom: 10 }} />
          <SkeletonLoader height={20} style={{ marginBottom: 25 }} />
          <SkeletonLoader height={120} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO HEADER */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: place.coverImage }} style={styles.heroImage} />
          
          <LinearGradient
            colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(248,247,252,1)']}
            style={styles.heroGradient}
          />

          <SafeAreaView style={styles.topActionRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.circleButton}>
              <Ionicons name="arrow-back" size={22} color="#1E1B4B" />
            </TouchableOpacity>

            <View style={styles.rightActions}>
              <TouchableOpacity onPress={handleShare} style={[styles.circleButton, { marginRight: 10 }]}>
                <Ionicons name="share-social-outline" size={22} color="#1E1B4B" />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleOpenInsta} style={styles.circleButton}>
                <Ionicons name="logo-instagram" size={22} color="#1E1B4B" />
              </TouchableOpacity>
            </View>
          </SafeAreaView>

          {/* MAIN CARD INFO */}
          <View style={styles.titleCardContainer}>
            <View style={styles.glassTitleCard}>
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{place.categories || 'Scenic Spot'}</Text>
              </View>
              <Text style={styles.placeTitle}>{place.title}</Text>
              <Text style={styles.placeCaption}>{place.caption}</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#6366F1" />
                <Text style={styles.locationText}>{place.name}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* DETAILS SECTION */}
        <View style={styles.contentPadding}>
          {/* METRIC CHIPS */}
          <View style={styles.metricsRow}>
            <Card style={styles.metricCard}>
              <View style={styles.metricCardInner}>
                <Ionicons name="wallet-outline" size={18} color="#10B981" />
                <Text style={styles.metricValue}>{place.budget}</Text>
                <Text style={styles.metricLabel}>Budget</Text>
              </View>
            </Card>

            <Card style={styles.metricCard}>
              <View style={styles.metricCardInner}>
                <Ionicons name="sunny-outline" size={18} color="#F59E0B" />
                <Text style={styles.metricValue}>{place.bestTime}</Text>
                <Text style={styles.metricLabel}>Best Season</Text>
              </View>
            </Card>

            <Card style={styles.metricCard}>
              <View style={styles.metricCardInner}>
                <Ionicons name="time-outline" size={18} color="#6366F1" />
                <Text style={styles.metricValue}>{place.days} Days</Text>
                <Text style={styles.metricLabel}>Duration</Text>
              </View>
            </Card>
          </View>

          {/* DESCRIPTION */}
          <Text style={styles.sectionHeader}>About This Spot</Text>
          <Text style={styles.descText}>{place.desc}</Text>

          {/* MAP */}
          {place.locationURL ? (
            <TouchableOpacity onPress={handleOpenMap} activeOpacity={0.9} style={styles.mapButton}>
              <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.mapButtonGradient}>
                <Ionicons name="navigate" size={24} color="#6366F1" />
                <Text style={styles.mapButtonText}>Get Location Directions</Text>
                <Ionicons name="chevron-forward" size={18} color="#6366F1" />
              </LinearGradient>
            </TouchableOpacity>
          ) : null}

          {/* RELATED JOURNEYS */}
          {relatedTrips.length > 0 && (
            <View style={styles.relatedContainer}>
              <Text style={styles.sectionHeader}>🎒 Related Journeys</Text>
              {relatedTrips.slice(0, 3).map((trip) => (
                <TripCard
                  key={trip._id}
                  trip={trip}
                  onPress={() => navigation.navigate('TripDetails', { tripId: trip._id })}
                />
              ))}
            </View>
          )}
        </View>
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
};

export default PlaceDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  loaderContainer: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  heroContainer: {
    height: 420,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  topActionRow: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  rightActions: {
    flexDirection: 'row',
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  titleCardContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 5,
  },
  glassTitleCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 30,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#C7D2FE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    color: '#3730A3',
    fontSize: 11,
    fontWeight: 'bold',
  },
  placeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  placeCaption: {
    fontSize: 14,
    color: '#4B5563',
    marginVertical: 4,
    fontWeight: '500',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
    marginLeft: 4,
  },
  contentPadding: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricCard: {
    width: '31%',
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 2,
  },
  metricCardInner: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginTop: 6,
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
    fontWeight: '500',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1B4B',
    marginBottom: 10,
  },
  descText: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 20,
  },
  mapButton: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 28,
  },
  mapButtonGradient: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapButtonText: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginLeft: 12,
  },
  relatedContainer: {
    marginTop: 10,
  },
});
