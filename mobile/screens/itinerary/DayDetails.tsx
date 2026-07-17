import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useGetLocationsByDayQuery, useReorderLocationsMutation, useDeleteLocationMutation } from '../redux/itinerary.api';
import { SkeletonLoader } from '../components';
import { ItineraryLocation } from '../../types/Itinerary';
import AddLocationBottomSheet from './AddLocationBottomSheet';
import { ItineraryLocationCard } from './components/ItineraryLocationCard';
const { width, height } = Dimensions.get('window');

const DayDetails = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { dayId, tripId } = route.params || {};

  const { data, isLoading } = useGetLocationsByDayQuery(dayId, { skip: !dayId });
  const [reorderLocations] = useReorderLocationsMutation();
  const [deleteLocation] = useDeleteLocationMutation();

  const [locations, setLocations] = useState<ItineraryLocation[]>([]);
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [editingLocation, setEditingLocation] = useState<ItineraryLocation | null>(null);

  useEffect(() => {
    if (data?.data) {
      setLocations([...data.data]);
    }
  }, [data]);

  const handleDragEnd = async ({ data: newData }: { data: ItineraryLocation[] }) => {
    setLocations(newData);
    
    // Call API to save new order
    const updates = newData.map((loc, index) => ({ id: loc._id, sortOrder: index }));
    await reorderLocations({ dayId, body: { updates } });
  };

  const renderItem = ({ item, drag, isActive, getIndex }: RenderItemParams<ItineraryLocation>) => {
    return (
      <ScaleDecorator>
        <ItineraryLocationCard
          item={item}
          isActive={isActive}
          onDrag={drag}
          onEdit={() => setEditingLocation(item)}
          onDelete={() => deleteLocation({ id: item._id, dayId })}
          index={getIndex() || 0}
        />
      </ScaleDecorator>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <SkeletonLoader height={250} style={{ borderRadius: 0 }} />
        <View style={{ padding: 20 }}>
          <SkeletonLoader height={80} style={{ marginBottom: 15 }} />
          <SkeletonLoader height={80} style={{ marginBottom: 15 }} />
        </View>
      </SafeAreaView>
    );
  }

  // Calculate Map center
  const mapRegion = locations.length > 0 ? {
    latitude: locations[0].latitude || 15.2993,
    longitude: locations[0].longitude || 74.1240,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  } : {
    latitude: 15.2993, // Default to Goa
    longitude: 74.1240,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  };

  const coordinates = locations
    .filter(loc => loc.latitude && loc.longitude)
    .map(loc => ({ latitude: loc.latitude!, longitude: loc.longitude! }));

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        
        {/* MAP SECTION */}
        <View style={styles.mapContainer}>
          <MapView style={styles.map} initialRegion={mapRegion}>
            {locations.map((loc, index) => {
              if (loc.latitude && loc.longitude) {
                const name = loc.placeId ? loc.placeId.title : loc.customName;
                return (
                  <Marker
                    key={loc._id}
                    coordinate={{ latitude: loc.latitude, longitude: loc.longitude }}
                    title={`${index + 1}. ${name}`}
                  />
                );
              }
              return null;
            })}
            {coordinates.length > 1 && (
              <Polyline coordinates={coordinates} strokeColor="#6366F1" strokeWidth={3} />
            )}
          </MapView>
          
          <SafeAreaView style={styles.mapOverlay}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.circleButton}>
              <Ionicons name="arrow-back" size={22} color="#1E1B4B" />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* TIMELINE LIST */}
        <View style={styles.listContainer}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Timeline</Text>
            <TouchableOpacity onPress={() => setShowAddSheet(true)} style={styles.addButton}>
              <Ionicons name="add" size={20} color="#6366F1" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          <DraggableFlatList
            data={locations}
            onDragEnd={handleDragEnd}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            contentContainerStyle={styles.flatListContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No locations added to this day.</Text>
              </View>
            }
          />
        </View>
        
        {(showAddSheet || editingLocation) && (
          <AddLocationBottomSheet 
            dayId={dayId} 
            onClose={() => {
              setShowAddSheet(false);
              setEditingLocation(null);
            }} 
            sortOrder={locations.length}
            editLocation={editingLocation}
          />
        )}
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  loaderContainer: { flex: 1, backgroundColor: '#F8F7FC' },
  container: { flex: 1, backgroundColor: '#F8F7FC' },
  mapContainer: { height: height * 0.35, width: '100%' },
  map: { position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 },
  mapOverlay: { position: 'absolute', top: 0, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  circleButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  listContainer: { flex: 1, backgroundColor: '#F8F7FC', borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, paddingTop: 20 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  listTitle: { fontSize: 20, fontWeight: '700', color: '#1E1B4B' },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EEF2FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  addButtonText: { color: '#6366F1', fontWeight: '600', marginLeft: 4 },
  flatListContent: { paddingHorizontal: 20, paddingBottom: 50 },
  emptyContainer: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#64748B' },
});

export default DayDetails;
