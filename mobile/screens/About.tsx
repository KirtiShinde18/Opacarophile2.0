import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Avatar, Card, FAB } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useGetProfileQuery } from './redux/profile.api';
import { useGetTripsQuery } from './redux/trip.api';
import { useGetPlacesQuery } from './redux/place.api';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';
import { LoginModal } from './LoginModal';
import { SkeletonLoader, EmptyState } from './components';

const About = () => {
  const navigation = useNavigation<AppNavigation>();
  const [refreshing, setRefreshing] = useState(false);
  const [loginVisible, setLoginVisible] = useState(false);

  // Redux Auth State
  const { isLoggedIn } = useSelector((state: any) => state.auth);

  // Secret Tap Gesture
  const avatarTapCount = useRef(0);

  // APIs
  const { data: profileData, isLoading: profileLoading, refetch: refetchProfile } = useGetProfileQuery();
  const { data: tripsData, isLoading: tripsLoading, refetch: refetchTrips } = useGetTripsQuery();
  const { data: placesData, isLoading: placesLoading, refetch: refetchPlaces } = useGetPlacesQuery();

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetchProfile(), refetchTrips(), refetchPlaces()]);
    setRefreshing(false);
  };

  const profile = profileData?.result?.[0];
  const trips = tripsData?.result || [];
  const places = placesData?.result || [];

  // Dynamic Statistics
  const tripsCount = trips.length;
  const placesCount = places.length;
  
  const countriesSet = new Set<string>();
  trips.forEach((t) => {
    if (t.name) countriesSet.add(t.name.trim());
  });
  const countriesCount = countriesSet.size;

  const handleOpenLink = (url?: string) => {
    if (url && url.startsWith('http')) {
      Linking.openURL(url).catch((err) => console.error("Couldn't open URL", err));
    } else {
      console.warn("Invalid URL:", url);
    }
  };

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

  const isLoading = profileLoading || tripsLoading || placesLoading;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#818CF8']} />
        }
      >
        {/* HEADER COVER */}
        <LinearGradient colors={['#E9D5FF', '#C7D2FE']} style={styles.coverGradient}>
          <Text style={styles.coverText}>WANDERLUST PORTFOLIO</Text>
        </LinearGradient>

        {/* PROFILE CARD */}
        <View style={styles.profileHeaderContainer}>
          {isLoading ? (
            <View style={{ alignItems: 'center' }}>
              <SkeletonLoader height={100} width={100} style={{ borderRadius: 50 }} />
              <SkeletonLoader height={30} width={150} style={{ marginTop: 10 }} />
              <SkeletonLoader height={15} width={220} style={{ marginTop: 6 }} />
            </View>
          ) : (
            <View style={styles.profileHeaderContent}>
              {/* Secret trigger: Tap profile image 7 times */}
              <TouchableOpacity onPress={handleAvatarTap} activeOpacity={0.9}>
                <Avatar.Image
                  size={110}
                  source={{
                    uri: profile?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
                  }}
                  style={styles.profileAvatar}
                />
              </TouchableOpacity>
              <Text variant="headlineMedium" style={styles.profileName}>
                {profile?.name || 'Explorer'}
              </Text>
              <Text style={styles.profileTagline}>
                {profile?.title || 'Adventure Photographer & Travel Blogger'}
              </Text>
              <Text style={styles.profileCaption}>
                {profile?.caption || 'Capturing moments from around the world. Let\'s explore the beautiful horizons together.'}
              </Text>
            </View>
          )}

          {/* SOCIAL LINKS */}
          {!isLoading && (
            <View style={styles.socialRow}>
              {profile?.instaURL ? (
                <TouchableOpacity onPress={() => handleOpenLink(profile.instaURL)} style={styles.socialBtn}>
                  <Ionicons name="logo-instagram" size={20} color="#E1306C" />
                  <Text style={styles.socialText}>Instagram</Text>
                </TouchableOpacity>
              ) : null}

              {profile?.githubURL ? (
                <TouchableOpacity onPress={() => handleOpenLink(profile.githubURL)} style={styles.socialBtn}>
                  <Ionicons name="logo-github" size={20} color="#181717" />
                  <Text style={styles.socialText}>GitHub</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          )}
        </View>

        {/* METRICS DASHBOARD */}
        <View style={styles.metricsBox}>
          <View style={styles.metricItem}>
            <Text style={styles.metricNumber}>{countriesCount}</Text>
            <Text style={styles.metricLabel}>Countries</Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metricItem}>
            <Text style={styles.metricNumber}>{tripsCount}</Text>
            <Text style={styles.metricLabel}>Journeys</Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metricItem}>
            <Text style={styles.metricNumber}>{placesCount}</Text>
            <Text style={styles.metricLabel}>Places Visited</Text>
          </View>
        </View>

        {/* JOURNEY HISTORY TIMELINE */}
        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>🗺️ Journey History</Text>
          {isLoading ? (
            <View style={{ paddingHorizontal: 20 }}>
              <SkeletonLoader height={60} style={{ marginBottom: 10 }} />
              <SkeletonLoader height={60} style={{ marginBottom: 10 }} />
            </View>
          ) : trips.length === 0 ? (
            <EmptyState title="No journeys yet" description="Add your trips to start mapping your journey timeline." />
          ) : (
            <View style={styles.timelineList}>
              {trips.map((trip, idx) => (
                <View key={trip._id} style={styles.timelineRow}>
                  <View style={styles.timelineIndicatorColumn}>
                    <View style={styles.timelineCircle}>
                      <Ionicons name="airplane-outline" size={14} color="#6366F1" />
                    </View>
                    {idx < trips.length - 1 && <View style={styles.timelineVerticalLine} />}
                  </View>
                  
                  <View style={styles.timelineContentColumn}>
                    <Card style={styles.timelineCard}>
                      <Card.Content>
                        <View style={styles.timelineHeaderRow}>
                          <Text style={styles.timelineDateText}>{trip.fromDate} - {trip.toDate}</Text>
                          <View style={styles.timelineCountryBadge}>
                            <Text style={styles.timelineCountryText}>{trip.name}</Text>
                          </View>
                        </View>
                        <Text style={styles.timelineTitleText}>{trip.title}</Text>
                        <Text style={styles.timelineDescText} numberOfLines={2}>{trip.desc}</Text>
                      </Card.Content>
                    </Card>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB FOR LOGGED IN ADMIN */}
      {isLoggedIn && (
        <FAB
          icon="cog"
          style={styles.fab}
          color="#fff"
          onPress={() => navigation.navigate('AdminDashboard' as any)}
        />
      )}

      {/* MODAL */}
      <LoginModal
        visible={loginVisible}
        onClose={() => setLoginVisible(false)}
        onLoginSuccess={() => navigation.navigate('AdminDashboard' as any)}
      />
    </SafeAreaView>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  coverGradient: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverText: {
    color: '#1E1B4B',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: -20,
  },
  profileHeaderContainer: {
    backgroundColor: '#fff',
    borderRadius: 35,
    marginHorizontal: 20,
    marginTop: -45,
    padding: 24,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
    alignItems: 'center',
  },
  profileHeaderContent: {
    alignItems: 'center',
  },
  profileAvatar: {
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#E5E7EB',
  },
  profileName: {
    fontWeight: '800',
    color: '#1E1B4B',
    marginTop: 12,
  },
  profileTagline: {
    fontSize: 13,
    color: '#6366F1',
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  profileCaption: {
    fontSize: 14,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 12,
    paddingHorizontal: 10,
  },
  socialRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'center',
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  socialText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 6,
  },
  metricsBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 25,
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    fontWeight: '500',
  },
  metricDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
  },
  timelineSection: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E1B4B',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  timelineList: {
    paddingHorizontal: 20,
  },
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timelineIndicatorColumn: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EEF2F6',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  timelineVerticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 4,
  },
  timelineContentColumn: {
    flex: 1,
  },
  timelineCard: {
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 2,
  },
  timelineHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineDateText: {
    fontSize: 11,
    color: '#6366F1',
    fontWeight: 'bold',
  },
  timelineCountryBadge: {
    backgroundColor: '#EEF2F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  timelineCountryText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  timelineTitleText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1B4B',
    marginTop: 6,
  },
  timelineDescText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 90,
    backgroundColor: '#6366F1',
    borderRadius: 28,
  },
});