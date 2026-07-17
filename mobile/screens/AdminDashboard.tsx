import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Card, Button, Portal, Dialog, Snackbar, IconButton } from 'react-native-paper';
import { useGetTripsQuery, useDeleteTripMutation } from './redux/trip.api';
import { useGetPlacesQuery, useDeletePlaceMutation } from './redux/place.api';
import { useDispatch, useSelector } from 'react-redux';
import { clearCredentials } from './redux/authSlice';
import { useNavigation } from '@react-navigation/native';
import { AppNavigation } from '../types/Navigations';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StatsCard, SkeletonLoader } from './components';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<AppNavigation>();
  
  const [activeTab, setActiveTab] = useState<'trips' | 'places'>('trips');
  const [refreshing, setRefreshing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Queries
  const { data: tripsData, isLoading: tripsLoading, refetch: refetchTrips } = useGetTripsQuery();
  const { data: placesData, isLoading: placesLoading, refetch: refetchPlaces } = useGetPlacesQuery();

  // Mutations
  const [deleteTrip] = useDeleteTripMutation();
  const [deletePlace] = useDeletePlaceMutation();

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetchTrips(), refetchPlaces()]);
    setRefreshing(false);
  };

  const handleLogout = () => {
    dispatch(clearCredentials());
    navigation.reset({
      index: 0,
      routes: [{ name: 'landing' as any }],
    });
  };

  const trips = tripsData?.result || [];
  const places = placesData?.result || [];

  // Stats
  const totalTrips = trips.length;
  const totalPlaces = places.length;
  const countriesSet = new Set<string>();
  trips.forEach((t) => {
    if (t.name) countriesSet.add(t.name.trim());
  });
  const totalCountries = countriesSet.size;

  const handleDeleteTrip = (id: string, name: string) => {
    Alert.alert(
      '🗑️ Delete Trip',
      `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTrip({ _id: id }).unwrap();
              setToastMsg('Trip deleted successfully 🎉');
              setToastVisible(true);
            } catch (err: any) {
              setToastMsg(err.data?.message || 'Failed to delete trip.');
              setToastVisible(true);
            }
          },
        },
      ]
    );
  };

  const handleDeletePlace = (id: string, title: string) => {
    Alert.alert(
      '🗑️ Delete Spot',
      `Are you sure you want to delete "${title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletePlace({ _id: id }).unwrap();
              setToastMsg('Spot deleted successfully 🎉');
              setToastVisible(true);
            } catch (err: any) {
              setToastMsg(err.data?.message || 'Failed to delete spot.');
              setToastVisible(true);
            }
          },
        },
      ]
    );
  };

  const isLoading = tripsLoading || placesLoading;

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text variant="headlineMedium" style={styles.headerTitle}>
            Queen Panel 👑
          </Text>
          <Text style={styles.headerSubtitle}>🌸 Manage portfolio items dynamically</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('AdminProfileForm' as any)} 
            style={[styles.logoutBtn, { backgroundColor: '#EEF2F6', borderColor: '#C7D2FE', marginRight: 10 }]}
          >
            <Ionicons name="person-outline" size={22} color="#4F46E5" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#818CF8']} />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* STATS ROW */}
        <View style={styles.statsRow}>
          <StatsCard count={totalCountries} label="Countries" icon="globe-outline" colors={['#F8F7FC', '#E9D5FF']} />
          <StatsCard count={totalTrips} label="Trips" icon="navigate-outline" colors={['#F8F7FC', '#C7D2FE']} />
          <StatsCard count={totalPlaces} label="Places" icon="camera-outline" colors={['#F8F7FC', '#E9D5FF']} />
        </View>

        {/* TAB CONTROLS */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'trips' && styles.activeTab]}
            onPress={() => setActiveTab('trips')}
          >
            <Ionicons
              name={activeTab === 'trips' ? 'navigate' : 'navigate-outline'}
              size={18}
              color={activeTab === 'trips' ? '#4F46E5' : '#6B7280'}
            />
            <Text style={[styles.tabText, activeTab === 'trips' && styles.activeTabText]}>
              Trips ({totalTrips})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'places' && styles.activeTab]}
            onPress={() => setActiveTab('places')}
          >
            <Ionicons
              name={activeTab === 'places' ? 'camera' : 'camera-outline'}
              size={18}
              color={activeTab === 'places' ? '#4F46E5' : '#6B7280'}
            />
            <Text style={[styles.tabText, activeTab === 'places' && styles.activeTabText]}>
              Places ({totalPlaces})
            </Text>
          </TouchableOpacity>
        </View>

        {/* ADD ACTION BUTTON */}
        <TouchableOpacity
          onPress={() => {
            if (activeTab === 'trips') {
              navigation.navigate('AdminTripForm' as any);
            } else {
              navigation.navigate('AdminPlaceForm' as any);
            }
          }}
          activeOpacity={0.9}
          style={styles.addButton}
        >
          <LinearGradient colors={['#818CF8', '#6366F1']} style={styles.addGradient}>
            <Ionicons name="add" size={24} color="#fff" />
            <Text style={styles.addButtonText}>
              Add New {activeTab === 'trips' ? 'Trip' : 'Scenic Spot'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* CONTENT ITEMS LIST */}
        {isLoading ? (
          <View style={{ marginTop: 10 }}>
            <SkeletonLoader height={100} style={styles.skeleton} />
            <SkeletonLoader height={100} style={styles.skeleton} />
          </View>
        ) : activeTab === 'trips' ? (
          trips.length === 0 ? (
            <Text style={styles.emptyText}>No trips registered on the server yet.</Text>
          ) : (
            trips.map((item) => (
              <Card key={item._id} style={styles.itemCard}>
                <View style={styles.cardInner}>
                  <Image source={{ uri: item.tripImage }} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.itemSub}>{item.name}</Text>
                    <Text style={styles.itemDates}>🗓️ {item.fromDate} - {item.toDate}</Text>
                  </View>
                  <View style={styles.itemActions}>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('AdminTripForm' as any, { tripId: item._id })}
                      style={[styles.actionBtn, styles.editBtn]}
                    >
                      <Ionicons name="create-outline" size={18} color="#4F46E5" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDeleteTrip(item._id, item.title)}
                      style={[styles.actionBtn, styles.deleteBtn]}
                    >
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                </View>
              </Card>
            ))
          )
        ) : places.length === 0 ? (
          <Text style={styles.emptyText}>No spots registered on the server yet.</Text>
        ) : (
          places.map((item) => (
            <Card key={item._id} style={styles.itemCard}>
              <View style={styles.cardInner}>
                <Image source={{ uri: item.coverImage }} style={styles.itemImage} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.itemSub}>{item.name}</Text>
                  <Text style={styles.itemDates}>💰 Budget: {item.budget}</Text>
                </View>
                <View style={styles.itemActions}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('AdminPlaceForm' as any, { placeId: item._id })}
                    style={[styles.actionBtn, styles.editBtn]}
                  >
                    <Ionicons name="create-outline" size={18} color="#4F46E5" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeletePlace(item._id, item.title)}
                    style={[styles.actionBtn, styles.deleteBtn]}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))
        )}
      </ScrollView>

      <Snackbar
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
        duration={3000}
        style={styles.snackbar}
      >
        {toastMsg}
      </Snackbar>
    </SafeAreaView>
  );
};

export default AdminDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  headerTitle: {
    fontWeight: '800',
    color: '#1E1B4B',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  logoutBtn: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  tabRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 25,
    backgroundColor: '#EEF2F6',
    borderRadius: 20,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 16,
  },
  activeTab: {
    backgroundColor: '#fff',
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 8,
  },
  activeTabText: {
    color: '#4F46E5',
    fontWeight: '700',
  },
  addButton: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 3,
  },
  addGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 8,
  },
  itemCard: {
    marginHorizontal: 20,
    marginVertical: 6,
    borderRadius: 24,
    backgroundColor: '#fff',
    elevation: 2,
    overflow: 'hidden',
  },
  cardInner: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  itemImage: {
    width: 65,
    height: 65,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1B4B',
  },
  itemSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  itemDates: {
    fontSize: 11,
    color: '#818CF8',
    fontWeight: '500',
    marginTop: 2,
  },
  itemActions: {
    flexDirection: 'row',
  },
  actionBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  editBtn: {
    backgroundColor: '#EEF2F6',
  },
  deleteBtn: {
    backgroundColor: '#FEF2F2',
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    marginTop: 30,
    paddingHorizontal: 40,
  },
  skeleton: {
    marginHorizontal: 20,
    borderRadius: 24,
    marginBottom: 12,
  },
  snackbar: {
    backgroundColor: '#1E1B4B',
    borderRadius: 15,
  },
});
