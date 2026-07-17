import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Share,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Card, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useGetTripsQuery } from './redux/trip.api';
import { useGetFullItineraryByTripQuery } from './redux/itinerary.api';
import { getFullImageUrl } from './redux/apiConfig';
import { SkeletonLoader, Timeline, ImageGallery, EmptyState } from './components';

const { width } = Dimensions.get('window');

const TripDetails = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { tripId } = route.params || {};

  // Fetch all trips and select the target one
  const { data: tripsData, isLoading: tripLoading } = useGetTripsQuery();
  const { data: itineraryData, isLoading: itineraryLoading, refetch: refetchItinerary } = useGetFullItineraryByTripQuery(tripId, { skip: !tripId });

  const trip = tripsData?.result?.find((t) => t._id === tripId);

  const handleShare = async () => {
    if (!trip) return;
    try {
      await Share.share({
        message: `Check out my trip to ${trip.name}: ${trip.title}!\nFollow my travel portfolio.`,
        url: trip.instaURL || trip.githubURL,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpenMap = () => {
    if (trip?.locationURL && trip.locationURL.startsWith('http')) {
      Linking.openURL(trip.locationURL).catch((err) => console.error("Couldn't load map", err));
    } else {
      console.warn("Invalid map URL:", trip?.locationURL);
    }
  };

  const handleOpenInsta = () => {
    if (trip?.instaURL && trip.instaURL.startsWith('http')) {
      Linking.openURL(trip.instaURL).catch((err) => console.error("Couldn't load instagram", err));
    } else {
      console.warn("Invalid Instagram URL:", trip?.instaURL);
    }
  };

  if (tripLoading || !trip) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <SkeletonLoader height={300} style={{ borderRadius: 0 }} />
        <View style={{ padding: 20 }}>
          <SkeletonLoader height={40} style={{ marginBottom: 10 }} />
          <SkeletonLoader height={20} style={{ marginBottom: 25 }} />
          <SkeletonLoader height={100} />
        </View>
      </SafeAreaView>
    );
  }

  // Generate gallery items from the itinerary locations that have backend images
  const galleryImages = itineraryData?.data
    ?.flatMap((day) => day.locations)
    ?.map((loc) => loc.placeId?.image)
    ?.filter((img) => img)
    ?.map((img) => ({ url: getFullImageUrl(img) })) || [];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO IMAGE SECTION */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: trip.tripImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' }} style={styles.heroImage} />
          
          <LinearGradient
            colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(248,247,252,1)']}
            style={styles.heroGradient}
          />

          {/* BACK & ACTION BUTTONS */}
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

          {/* GLASSMORPHISM TITLE OVERLAY */}
          <View style={styles.titleCardContainer}>
            <View style={styles.glassTitleCard}>
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{trip.categories}</Text>
              </View>
              <Text style={styles.tripTitle}>{trip.title}</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#6366F1" />
                <Text style={styles.locationText}>{trip.name}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* TRIP INFO / METRICS */}
        <View style={styles.contentPadding}>
          <View style={styles.infoGrid}>
            <Card style={styles.infoCard}>
              <View style={styles.infoCardInner}>
                <Ionicons name="calendar-outline" size={20} color="#818CF8" />
                <Text style={styles.infoValue}>Dates</Text>
                <Text style={styles.infoLabel}>{trip.fromDate} - {trip.toDate}</Text>
              </View>
            </Card>

            <Card style={styles.infoCard}>
              <View style={styles.infoCardInner}>
                <Ionicons name="wallet-outline" size={20} color="#34D399" />
                <Text style={styles.infoValue}>Best Time</Text>
                <Text style={styles.infoLabel}>Year Round</Text>
              </View>
            </Card>
          </View>

          {/* OVERVIEW */}
          <Text style={styles.sectionHeader}>Overview</Text>
          <Text style={styles.overviewText}>{trip.desc}</Text>

          {/* MAP ACTION SECTION */}
          {trip.locationURL ? (
            <TouchableOpacity onPress={handleOpenMap} activeOpacity={0.9} style={styles.mapCard}>
              <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.mapCardGradient}>
                <Ionicons name="map" size={28} color="#4F46E5" />
                <View style={styles.mapCardTextContainer}>
                  <Text style={styles.mapCardTitle}>Interactive Map View</Text>
                  <Text style={styles.mapCardSub}>Click to open location in Google Maps</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#4F46E5" />
              </LinearGradient>
            </TouchableOpacity>
          ) : null}

          {/* GALLERY */}
          {galleryImages.length > 0 && <ImageGallery images={galleryImages} />}

          {/* DAY-WISE TIMELINE ITINERARY */}
          <Text style={styles.sectionHeader}>Daily Itinerary</Text>
          {itineraryLoading ? (
            <SkeletonLoader height={180} />
          ) : itineraryData?.hasItinerary ? (
            <Timeline days={itineraryData.data} />
          ) : (
            <View style={styles.emptyStateContainer}>
               <EmptyState 
                 icon="calendar-outline" 
                 title="No Itinerary Added" 
                 description="No itinerary has been added for this journey yet. The travel plan will appear here once it is available." 
               />
               <TouchableOpacity style={styles.refreshBtn} onPress={refetchItinerary}>
                 <Ionicons name="refresh-outline" size={16} color="#6366F1" />
                 <Text style={styles.refreshBtnText}>Refresh</Text>
               </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity 
            style={styles.manageItineraryBtn} 
            onPress={() => navigation.navigate('DailyItineraryList', { tripId: trip._id })}
          >
            <Ionicons name="calendar" size={20} color="#FFFFFF" />
            <Text style={styles.manageItineraryText}>Manage Daily Itinerary</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
};

export default TripDetails;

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
    height: 400,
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
    backgroundColor: '#E9D5FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    color: '#6B21A8',
    fontSize: 11,
    fontWeight: 'bold',
  },
  tripTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  locationText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
    marginLeft: 4,
  },
  contentPadding: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  infoCard: {
    width: '48%',
    borderRadius: 22,
    backgroundColor: '#fff',
    elevation: 2,
  },
  infoCardInner: {
    padding: 16,
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 6,
  },
  infoLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'center',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1B4B',
    marginBottom: 10,
    marginTop: 10,
  },
  overviewText: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 20,
  },
  mapCard: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 3,
  },
  mapCardGradient: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapCardTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  mapCardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  mapCardSub: {
    fontSize: 12,
    color: '#4B5563',
    marginTop: 2,
  },
  manageItineraryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 20,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  manageItineraryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  emptyStateContainer: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
  },
  refreshBtnText: {
    color: '#6366F1',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6,
  }
});
