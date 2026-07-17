import React, { useRef, useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Animated,
  Dimensions,
  ScrollView,
  Linking,
} from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { TRIP } from '../types/Trip';
import { PLACE, PLACES_OF_PLACE } from '../types/Place';
import { FullItineraryDay, ItineraryLocation } from '../types/Itinerary';
import { getOfficialLocationImage } from '../utils/imageService';
import { getFullImageUrl } from './redux/apiConfig';

const { width } = Dimensions.get('window');

// ==========================================
// 1. SKELETON LOADER
// ==========================================
export const SkeletonLoader = ({ height = 150, width: loaderWidth = '100%', style }: { height?: number; width?: any; style?: any }) => {
  const fadeAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.8,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fadeAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { height, width: loaderWidth, opacity: fadeAnim },
        style,
      ]}
    />
  );
};

// ==========================================
// 2. EMPTY STATE
// ==========================================
export const EmptyState = ({ title, description, icon = 'airplane-outline' }: { title: string; description: string; icon?: string }) => {
  return (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconCircle}>
        <Ionicons name={icon as any} size={48} color="#C7D2FE" />
      </View>
      <Text variant="titleMedium" style={styles.emptyTitle}>
        {title}
      </Text>
      <Text variant="bodyMedium" style={styles.emptyDesc}>
        {description}
      </Text>
    </View>
  );
};

// ==========================================
// 3. STATS CARD
// ==========================================
export const StatsCard = ({ count, label, icon, colors = ['#F8F7FC', '#E9D5FF'] }: { count: string | number; label: string; icon: string; colors?: [string, string] }) => {
  return (
    <Card style={styles.statCard}>
      <LinearGradient colors={colors} style={styles.statCardGradient}>
        <View style={styles.statIconContainer}>
          <Ionicons name={icon as any} size={22} color="#4F46E5" />
        </View>
        <Text style={styles.statCount}>{count}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </LinearGradient>
    </Card>
  );
};

// ==========================================
// 4. SEARCH BAR
// ==========================================
export const SearchBar = ({ value, onChangeText, placeholder = 'Search destinations...' }: { value: string; onChangeText: (t: string) => void; placeholder?: string }) => {
  return (
    <View style={styles.searchContainer}>
      <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        style={styles.searchInput}
        value={value}
        onChangeText={onChangeText}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={18} color="#94A3B8" />
        </TouchableOpacity>
      )}
    </View>
  );
};

// ==========================================
// 5. CATEGORY CHIP
// ==========================================
export const CategoryChip = ({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.chipContainer,
        selected && styles.chipSelected,
      ]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

// ==========================================
// 6. HERO CAROUSEL (Featured Trips)
// ==========================================
export const HeroCarousel = ({ trips, onPressTrip }: { trips: TRIP[]; onPressTrip: (trip: TRIP) => void }) => {
  const scrollX = useRef(new Animated.Value(0)).current;

  if (!trips || trips.length === 0) {
    return <SkeletonLoader height={240} style={{ borderRadius: 30, marginHorizontal: 20 }} />;
  }

  return (
    <View style={styles.carouselContainer}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={width - 40}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 20 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {trips.slice(0, 5).map((trip, index) => {
          return (
            <TouchableOpacity
              key={trip._id}
              activeOpacity={0.9}
              onPress={() => onPressTrip(trip)}
              style={styles.carouselSlide}
            >
              <Image source={{ uri: trip.tripImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' }} style={styles.carouselImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.85)']}
                style={styles.carouselOverlay}
              >
                <View style={styles.carouselContent}>
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{trip.categories.split(',')[0] || 'Featured'}</Text>
                  </View>
                  <Text style={styles.carouselTitle}>{trip.title}</Text>
                  <Text style={styles.carouselSub}>{trip.name}</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
};

// ==========================================
// 7. TRIP CARD
// ==========================================
export const TripCard = ({ trip, onPress, onLikePress, isLiked }: { trip: TRIP; onPress: () => void; onLikePress?: () => void; isLiked?: boolean }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const likeScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  const animateLike = () => {
    if (onLikePress) {
      onLikePress();
      Animated.sequence([
        Animated.timing(likeScale, { toValue: 1.4, duration: 100, useNativeDriver: true }),
        Animated.spring(likeScale, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]).start();
    }
  };

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, styles.tripCardContainer]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
      >
        <Card style={styles.tripCard}>
          <View style={styles.tripCardImageContainer}>
            <Image
              source={{ uri: trip.tripImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800' }}
              style={styles.tripCardImage}
            />
            <LinearGradient
              colors={['rgba(0,0,0,0.35)', 'transparent', 'rgba(0,0,0,0.65)']}
              style={styles.tripCardGradient}
            />
            
            {/* Top Row */}
            <View style={styles.tripCardTopRow}>
              <View style={styles.tripCardCategoryBadge}>
                <Text style={styles.tripCardCategoryText}>{trip.categories}</Text>
              </View>
              {onLikePress && (
                <TouchableOpacity onPress={animateLike} style={styles.likeButton}>
                  <Animated.View style={{ transform: [{ scale: likeScale }] }}>
                    <Ionicons
                      name={isLiked ? 'heart' : 'heart-outline'}
                      size={22}
                      color={isLiked ? '#EF4444' : '#fff'}
                    />
                  </Animated.View>
                </TouchableOpacity>
              )}
            </View>

            {/* Bottom Row */}
            <View style={styles.tripCardBottomRow}>
              <View>
                <Text style={styles.tripCardTitle} numberOfLines={2}>
                  {trip.title}
                </Text>
                <View style={styles.tripCardMetaRow}>
                  <Ionicons name="location-outline" size={14} color="#E2E8F0" />
                  <Text style={styles.tripCardMetaText}>{trip.name}</Text>
                  <Ionicons name="calendar-outline" size={14} color="#E2E8F0" style={{ marginLeft: 10 }} />
                  <Text style={styles.tripCardMetaText}>{trip.fromDate} - {trip.toDate}</Text>
                </View>
              </View>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    </Animated.View>
  );
};

// ==========================================
// 8. PLACE CARD (Pinterest Masonry style)
// ==========================================
export const PlaceCard = ({ place, onPress }: { place: PLACE; onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  // Height is randomized to simulate beautiful Pinterest masonry grid
  const cardHeight = place._id.charCodeAt(place._id.length - 1) % 2 === 0 ? 230 : 180;

  return (
    <Animated.View style={[{ transform: [{ scale }] }, styles.placeCardContainer]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
      >
        <View style={[styles.placeCard, { height: cardHeight }]}>
          <Image source={{ uri: place.coverImage }} style={styles.placeCardImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.placeCardGradient}
          />
          <View style={styles.placeCardContent}>
            <Text style={styles.placeCardTitle} numberOfLines={1}>{place.title}</Text>
            <View style={styles.placeCardDetails}>
              <Text style={styles.placeCardSub} numberOfLines={1}>💰 {place.budget}</Text>
              <Text style={styles.placeCardSub} numberOfLines={1}>🌤️ {place.bestTime}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

// ==========================================
// 9. TIMELINE (Day-wise Itinerary)
// ==========================================
const TimelineLocationItem = ({ loc, index, isLast }: { loc: ItineraryLocation, index: number, isLast: boolean }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isCustom = !loc.placeId;
  const name = isCustom ? loc.customName : loc.placeId?.title;
  const address = isCustom ? loc.address : loc.placeId?.name;

  useEffect(() => {
    let isMounted = true;
    const resolveImage = async () => {
      setIsLoading(true);
      if (isCustom && loc.customImage) {
        if (isMounted) {
          setImageUrl(loc.customImage);
          setIsLoading(false);
        }
        return;
      }
      if (!isCustom && loc.placeId?.image) {
        if (isMounted) {
          setImageUrl(getFullImageUrl(loc.placeId.image));
          setIsLoading(false);
        }
        return;
      }
      const wikiImage = await getOfficialLocationImage(name);
      if (isMounted) {
        setImageUrl(wikiImage);
        setIsLoading(false);
      }
    };
    resolveImage();
    return () => { isMounted = false; };
  }, [isCustom, loc.placeId?.image, name, loc.customImage]);

  return (
    <View style={styles.timelineRow}>
      <View style={styles.timelineLeft}>
        <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.timelineDot}>
          <Text style={styles.timelineDayText}>{index + 1}</Text>
        </LinearGradient>
        {!isLast && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineRight}>
        <Card style={styles.timelineCard}>
          <Card.Content>
            <View style={styles.timelineMeta}>
               <Text style={styles.timelineTimeText}>
                 <Ionicons name="time-outline" size={14} color="#6366F1" /> {loc.visitTime || 'Flexible Time'}
               </Text>
               {loc.estimatedDuration && (
                 <Text style={styles.timelineCategory}>
                   <Ionicons name="hourglass-outline" size={12} /> {loc.estimatedDuration}
                 </Text>
               )}
            </View>
            <Text style={styles.timelineTitle}>{name}</Text>
            
            {isLoading ? (
               <View style={[styles.timelineImage, styles.loadingContainer]}>
                 <Ionicons name="image-outline" size={24} color="#CBD5E1" />
               </View>
            ) : (
               <Image source={{ uri: imageUrl || 'https://placehold.co/800x600/e2e8f0/475569?text=No+Image' }} style={styles.timelineImage} />
            )}

            {(loc.estimatedArrivalTime || loc.estimatedDepartureTime) && (
              <View style={styles.timelineArrDepRow}>
                {loc.estimatedArrivalTime ? <Text style={styles.timelineArrDepText}>Arr: {loc.estimatedArrivalTime}</Text> : null}
                {loc.estimatedDepartureTime ? <Text style={styles.timelineArrDepText}>Dep: {loc.estimatedDepartureTime}</Text> : null}
              </View>
            )}

            {address ? <Text style={styles.timelineDesc}><Ionicons name="location-outline" size={14} /> {address}</Text> : null}
            
            {loc.description ? (
              <View style={styles.descriptionCard}>
                <View style={styles.descriptionHeader}>
                  <Text style={styles.descriptionIcon}>✨</Text>
                  <Text style={styles.descriptionTitle}>About this place</Text>
                </View>
                <Text style={styles.descriptionText}>"{loc.description}"</Text>
              </View>
            ) : null}
            
            {loc.googleMapsUrl ? (
              <TouchableOpacity style={styles.timelineMapLink} onPress={() => Linking.openURL(loc.googleMapsUrl!)}>
                <Ionicons name="map-outline" size={14} color="#6366F1" />
                <Text style={styles.timelineMapText}>Open in Google Maps</Text>
              </TouchableOpacity>
            ) : null}

            {loc.notes ? (
              <View style={styles.timelineNotesBox}>
                <Text style={styles.timelineNotesText}>{loc.notes}</Text>
              </View>
            ) : null}
          </Card.Content>
        </Card>
      </View>
    </View>
  );
};

export const Timeline = ({ days }: { days: FullItineraryDay[] }) => {
  return (
    <View style={styles.timelineContainer}>
      {days.map((day, dayIndex) => (
        <View key={day._id} style={styles.daySection}>
          <View style={styles.dayHeader}>
            <View style={styles.dayHeaderLine} />
            <Text style={styles.dayHeaderText}>Day {day.dayNumber}: {day.title}</Text>
            <Text style={styles.dayHeaderDate}>{new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
          </View>
          
          {day.locations && day.locations.length > 0 ? (
            day.locations.map((loc, locIndex) => (
              <TimelineLocationItem 
                key={loc._id} 
                loc={loc} 
                index={locIndex} 
                isLast={locIndex === day.locations.length - 1} 
              />
            ))
          ) : (
            <View style={styles.noLocationsBox}>
               <Ionicons name="map-outline" size={20} color="#94A3B8" />
               <Text style={styles.noLocationsText}>No locations planned for this day yet.</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

// ==========================================
// 10. IMAGE GALLERY
// ==========================================
export const ImageGallery = ({ images }: { images: { url: string }[] }) => {
  if (!images || images.length === 0) return null;

  return (
    <View style={styles.galleryContainer}>
      <Text style={styles.galleryHeading}>📸 Memories Gallery</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.galleryScroll}>
        {images.map((img, idx) => (
          <TouchableOpacity key={idx} activeOpacity={0.9} style={styles.galleryWrapper}>
            <Image source={{ uri: img.url }} style={styles.galleryItem} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#E2E8F0',
    borderRadius: 16,
    marginVertical: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 20,
  },
  emptyIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  emptyDesc: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  statCard: {
    width: '30%',
    borderRadius: 22,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  statCardGradient: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  statLabel: {
    fontSize: 12,
    color: '#4B5563',
    marginTop: 2,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F7FC',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 54,
    marginHorizontal: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E9D5FF',
    elevation: 1,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#1F2937',
    fontSize: 16,
  },
  chipContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipSelected: {
    backgroundColor: '#C7D2FE',
    borderColor: '#818CF8',
  },
  chipText: {
    color: '#4B5563',
    fontWeight: '600',
    fontSize: 14,
  },
  chipTextSelected: {
    color: '#1E1B4B',
  },
  carouselContainer: {
    marginVertical: 15,
  },
  carouselSlide: {
    width: width - 40,
    height: 240,
    marginRight: 15,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
  },
  carouselImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  carouselOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    justifyContent: 'flex-end',
  },
  carouselContent: {
    padding: 20,
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  carouselTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  carouselSub: {
    color: '#CBD5E1',
    fontSize: 14,
    marginTop: 4,
  },
  tripCardContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  tripCard: {
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  tripCardImageContainer: {
    height: 260,
    position: 'relative',
  },
  tripCardImage: {
    width: '100%',
    height: '100%',
  },
  tripCardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  tripCardTopRow: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tripCardCategoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tripCardCategoryText: {
    color: '#1E1B4B',
    fontSize: 12,
    fontWeight: 'bold',
  },
  likeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripCardBottomRow: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  tripCardTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  tripCardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tripCardMetaText: {
    color: '#E2E8F0',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  placeCardContainer: {
    flex: 1,
    margin: 6,
  },
  placeCard: {
    borderRadius: 28,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  placeCardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeCardGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  placeCardContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  placeCardTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  placeCardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  placeCardSub: {
    color: '#E5E7EB',
    fontSize: 10,
    fontWeight: '500',
  },
  timelineContainer: {
    paddingHorizontal: 5,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  timelineDayText: {
    color: '#1E1B4B',
    fontWeight: 'bold',
    fontSize: 12,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E9D5FF',
    marginVertical: 4,
  },
  timelineRight: {
    flex: 1,
    paddingBottom: 25,
  },
  timelineCard: {
    borderRadius: 20,
    backgroundColor: '#F8F7FC',
    elevation: 2,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  timelineImage: {
    width: '100%',
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
    resizeMode: 'cover',
  },
  timelineDesc: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 10,
  },
  descriptionCard: {
    backgroundColor: '#FFFBEB',
    padding: 14,
    borderRadius: 12,
    marginTop: 6,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FEF08A',
  },
  descriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  descriptionIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  descriptionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#B45309',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  timelineMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  timelineCategory: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  timelineTimeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6366F1',
  },
  timelineArrDepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timelineArrDepText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  timelineMapLink: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -4,
    marginBottom: 10,
  },
  timelineMapText: {
    fontSize: 13,
    color: '#6366F1',
    fontWeight: '600',
    marginLeft: 6,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
  },
  timelineNotesBox: {
    backgroundColor: '#EEF2FF',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#6366F1',
  },
  timelineNotesText: {
    color: '#4338CA',
    fontSize: 13,
    fontStyle: 'italic',
  },
  daySection: {
    marginBottom: 20,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  dayHeaderLine: {
    width: 4,
    height: 24,
    backgroundColor: '#4F46E5',
    borderRadius: 2,
    marginRight: 10,
  },
  dayHeaderText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E1B4B',
    flex: 1,
  },
  dayHeaderDate: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  noLocationsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginLeft: 40,
  },
  noLocationsText: {
    marginLeft: 8,
    fontSize: 13,
    color: '#64748B',
    fontStyle: 'italic',
  },
  galleryContainer: {
    marginVertical: 15,
  },
  galleryHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1B4B',
    marginLeft: 20,
    marginBottom: 10,
  },
  galleryScroll: {
    paddingHorizontal: 20,
  },
  galleryWrapper: {
    marginRight: 12,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 3,
  },
  galleryItem: {
    width: 140,
    height: 140,
    resizeMode: 'cover',
  },
});
