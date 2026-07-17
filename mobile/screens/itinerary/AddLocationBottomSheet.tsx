import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, Dimensions, ScrollView, Image, ActivityIndicator, Platform } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useAddLocationMutation, itineraryApi } from '../redux/itinerary.api';
import { useGetPlacesQuery } from '../redux/place.api';
import * as FileSystem from 'expo-file-system/legacy';
import { API_BASE_URL, getFullImageUrl } from '../redux/apiConfig';
import { useDispatch } from 'react-redux';
import { ItineraryLocation } from '../../types/Itinerary';

const { width, height } = Dimensions.get('window');

interface Props {
  dayId: string;
  sortOrder: number;
  onClose: () => void;
  editLocation?: ItineraryLocation | null;
}

const AddLocationBottomSheet: React.FC<Props> = ({ dayId, sortOrder, onClose, editLocation }) => {
  const dispatch = useDispatch();
  const [addLocation, { isLoading: isAdding }] = useAddLocationMutation();
  const { data: placesData } = useGetPlacesQuery();
  const [isUploading, setIsUploading] = useState(false);
  
  const isEditing = !!editLocation;
  const [activeTab, setActiveTab] = useState<'existing' | 'custom'>(isEditing ? 'custom' : 'existing');
  
  // Custom form state
  const [customName, setCustomName] = useState('');
  const [customImage, setCustomImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('');
  const [estimatedArrivalTime, setEstimatedArrivalTime] = useState('');
  const [estimatedDepartureTime, setEstimatedDepartureTime] = useState('');
  const [notes, setNotes] = useState('');
  
  React.useEffect(() => {
    if (editLocation) {
      setCustomName(editLocation.customName || '');
      setDescription(editLocation.description || '');
      setAddress(editLocation.address || '');
      setGoogleMapsUrl(editLocation.googleMapsUrl || '');
      setLatitude(editLocation.latitude?.toString() || '');
      setLongitude(editLocation.longitude?.toString() || '');
      setVisitTime(editLocation.visitTime || '');
      setEstimatedDuration(editLocation.estimatedDuration || '');
      setEstimatedArrivalTime(editLocation.estimatedArrivalTime || '');
      setEstimatedDepartureTime(editLocation.estimatedDepartureTime || '');
      setNotes(editLocation.notes || '');
      if (editLocation.customImage) {
        setCustomImage({ uri: getFullImageUrl(editLocation.customImage) } as ImagePicker.ImagePickerAsset);
      }
    }
  }, [editLocation]);
  
  const places = placesData?.result || [];

  const handleAddExisting = async (place: any) => {
    await addLocation({
      itineraryDayId: dayId,
      placeId: place._id,
      latitude: place.latitude || 15.2993,
      longitude: place.longitude || 74.1240,
      visitTime: "09:00 AM",
      sortOrder,
    });
    onClose();
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Permission to access camera roll is required!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setCustomImage(result.assets[0]);
    }
  };

  const handleAddCustom = async () => {
    if (!customName || !address || !googleMapsUrl || !customImage) {
      alert("Name, Address, Maps Link, and Image are required fields!");
      return;
    }

    setIsUploading(true);
    try {
      const endpoint = isEditing 
        ? `${API_BASE_URL}/api/itinerary/locations/${editLocation._id}` 
        : `${API_BASE_URL}/api/itinerary/locations`;
      const httpMethod = isEditing ? 'PUT' : 'POST';
      
      const isNewImage = customImage.uri && !customImage.uri.startsWith('http');
      const filename = customImage.fileName || customImage.uri.split('/').pop() || "customLocation.jpg";
      const type = customImage.mimeType || "image/jpeg";

      if (Platform.OS === 'web' || !isNewImage) {
        const formData = new FormData();
        if (!isEditing) formData.append("itineraryDayId", dayId);
        formData.append("customName", customName);
        formData.append("description", description);
        formData.append("address", address);
        formData.append("googleMapsUrl", googleMapsUrl);
        formData.append("latitude", latitude || "15.2993");
        formData.append("longitude", longitude || "74.1240");
        formData.append("visitTime", visitTime);
        formData.append("estimatedDuration", estimatedDuration);
        formData.append("estimatedArrivalTime", estimatedArrivalTime);
        formData.append("estimatedDepartureTime", estimatedDepartureTime);
        formData.append("notes", notes);
        if (!isEditing) formData.append("sortOrder", sortOrder.toString());
        formData.append("status", "Active");

        if (isNewImage) {
          const imageResponse = await fetch(customImage.uri);
          const blob = await imageResponse.blob();
          // @ts-ignore
          formData.append('customImage', blob, filename);
        }

        const response = await fetch(endpoint, {
          method: httpMethod,
          body: formData,
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || 'Error saving custom location.');
        }
      } else {
        // Native robust upload using FileSystem (only when there's a new local image)
        const response = await FileSystem.uploadAsync(endpoint, customImage.uri, {
          fieldName: 'customImage',
          httpMethod: httpMethod,
          // @ts-ignore
          uploadType: FileSystem.FileSystemUploadType?.MULTIPART || 1,
          mimeType: type,
          parameters: {
            ...(isEditing ? {} : { itineraryDayId: dayId, sortOrder: sortOrder.toString() }),
            customName,
            description,
            address,
            googleMapsUrl,
            latitude: latitude || "15.2993",
            longitude: longitude || "74.1240",
            visitTime,
            estimatedDuration,
            estimatedArrivalTime,
            estimatedDepartureTime,
            notes,
            status: "Active"
          },
        });

        let data;
        try {
           data = JSON.parse(response.body);
        } catch(e) {
           throw new Error(`Server returned non-JSON response: ${response.status}`);
        }

        if (response.status < 200 || response.status >= 300) {
          throw new Error(data.message || `Error saving custom location.`);
        }
      }
      
      // Invalidate tags manually to refresh the timeline
      dispatch(itineraryApi.util.invalidateTags([{ type: "ItineraryLocation", id: dayId }]));
      onClose();
    } catch (e: any) {
      console.error("SAVE LOCATION ERROR:", e);
      alert(`Failed to save custom location: ${e.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Portal>
      <Modal visible onDismiss={onClose} contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{isEditing ? "Edit Location" : "Add Location"}</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#1E1B4B" />
          </TouchableOpacity>
        </View>

        {!isEditing && (
          <View style={styles.tabs}>
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'existing' && styles.activeTab]}
              onPress={() => setActiveTab('existing')}
            >
              <Text style={[styles.tabText, activeTab === 'existing' && styles.activeTabText]}>Existing Places</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'custom' && styles.activeTab]}
              onPress={() => setActiveTab('custom')}
            >
              <Text style={[styles.tabText, activeTab === 'custom' && styles.activeTabText]}>Custom</Text>
            </TouchableOpacity>
          </View>
        )}

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'existing' ? (
            places.map(place => (
              <TouchableOpacity key={place._id} style={styles.placeItem} onPress={() => handleAddExisting(place)}>
                <Text style={styles.placeName}>{place.title}</Text>
                <Ionicons name="add-circle-outline" size={24} color="#6366F1" />
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.customForm}>
              <Text style={styles.sectionTitle}>Basic Information</Text>
              
              <TouchableOpacity style={styles.imagePickerBtn} onPress={pickImage}>
                {customImage ? (
                  <Image source={{ uri: customImage.uri }} style={styles.imagePreview} />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Ionicons name="image-outline" size={32} color="#94A3B8" />
                    <Text style={styles.imagePlaceholderText}>Upload Location Image *</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TextInput style={styles.input} placeholder="Location Name *" value={customName} onChangeText={setCustomName} />
              <TextInput style={[styles.input, { height: 80 }]} placeholder="Short Description" value={description} onChangeText={setDescription} multiline />
              
              <Text style={styles.sectionTitle}>Address & Maps</Text>
              <TextInput style={[styles.input, { height: 60 }]} placeholder="Full Address *" value={address} onChangeText={setAddress} multiline />
              <TextInput style={styles.input} placeholder="Google Maps Link *" value={googleMapsUrl} onChangeText={setGoogleMapsUrl} />
              <View style={styles.row}>
                <TextInput style={[styles.input, { flex: 1, marginRight: 8 }]} placeholder="Latitude" value={latitude} onChangeText={setLatitude} keyboardType="numeric" />
                <TextInput style={[styles.input, { flex: 1, marginLeft: 8 }]} placeholder="Longitude" value={longitude} onChangeText={setLongitude} keyboardType="numeric" />
              </View>

              <Text style={styles.sectionTitle}>Timeline Logistics</Text>
              <TextInput style={styles.input} placeholder="Visit Timing (e.g. 9:00 AM - 1:00 PM)" value={visitTime} onChangeText={setVisitTime} />
              <TextInput style={styles.input} placeholder="Recommended Duration" value={estimatedDuration} onChangeText={setEstimatedDuration} />
              <View style={styles.row}>
                <TextInput style={[styles.input, { flex: 1, marginRight: 8 }]} placeholder="Arr. Time" value={estimatedArrivalTime} onChangeText={setEstimatedArrivalTime} />
                <TextInput style={[styles.input, { flex: 1, marginLeft: 8 }]} placeholder="Dep. Time" value={estimatedDepartureTime} onChangeText={setEstimatedDepartureTime} />
              </View>
              <TextInput style={[styles.input, { height: 80 }]} placeholder="Notes & Tips" value={notes} onChangeText={setNotes} multiline />

              <Button 
                mode="contained" 
                onPress={handleAddCustom}
                style={styles.submitBtn}
                buttonColor="#4F46E5"
                loading={isUploading}
                disabled={isUploading}
                contentStyle={{ paddingVertical: 5 }}
              >
                {isEditing ? "Update Custom Location" : "Save Custom Location"}
              </Button>
              <View style={{ height: 40 }} />
            </View>
          )}
        </ScrollView>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', margin: 20, borderRadius: 24, padding: 20, maxHeight: height * 0.85 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 20, fontWeight: '700', color: '#1E1B4B' },
  tabs: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  activeTab: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  tabText: { color: '#64748B', fontWeight: '600' },
  activeTabText: { color: '#6366F1' },
  content: { flexGrow: 0 },
  placeItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  placeName: { fontSize: 16, color: '#1E1B4B' },
  customForm: { gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#334155', marginTop: 10, marginBottom: 4 },
  imagePickerBtn: { width: '100%', height: 160, borderRadius: 16, backgroundColor: '#F8FAFC', borderWidth: 2, borderColor: '#E2E8F0', borderStyle: 'dashed', overflow: 'hidden' },
  imagePreview: { width: '100%', height: '100%', resizeMode: 'cover' },
  imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imagePlaceholderText: { marginTop: 8, color: '#94A3B8', fontWeight: '500' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  input: { backgroundColor: '#F1F5F9', borderRadius: 12, padding: 15, fontSize: 15, color: '#1E1B4B' },
  submitBtn: { marginTop: 15, backgroundColor: '#6366F1', borderRadius: 12 },
});

export default AddLocationBottomSheet;
