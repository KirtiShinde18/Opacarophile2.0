import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';;
import { Text, Card, Snackbar } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useGetTripsQuery, useAddTripMutation, useUpdateTripMutation } from './redux/trip.api';
import { API_BASE_URL } from './redux/apiConfig';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';

const AdminTripForm = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { tripId } = route.params || {};

  const isEditMode = !!tripId;

  // API hooks
  const { data: tripsData, refetch: refetchTrips } = useGetTripsQuery();
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [categories, setCategories] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [githubURL, setGithubURL] = useState('');
  const [instaURL, setInstaURL] = useState('');
  const [locationURL, setLocationURL] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Snackbar Feedback
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (isEditMode && tripsData) {
      const trip = tripsData.result.find((t) => t._id === tripId);
      if (trip) {
        setName(trip.name);
        setTitle(trip.title);
        setDesc(trip.desc);
        setCategories(trip.categories);
        setFromDate(trip.fromDate);
        setToDate(trip.toDate);
        setGithubURL(trip.githubURL || '');
        setInstaURL(trip.instaURL || '');
        setLocationURL(trip.locationURL || '');
        setImageUri(trip.tripImage || null);
      }
    }
  }, [isEditMode, tripId, tripsData]);

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Media library access permission is required to upload images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  // RTK Query Hooks
  const [addTrip] = useAddTripMutation();
  const [updateTrip] = useUpdateTripMutation();

  const handleSave = async () => {
    if (!name || !title || !desc || !categories || !fromDate || !toDate) {
      setToastMsg('Please fill in all required fields.');
      setToastVisible(true);
      return;
    }

    try {
      setIsSaving(true);
      const endpoint = isEditMode 
        ? `${API_BASE_URL}/api/trip/updateTrip/${tripId}` 
        : `${API_BASE_URL}/api/trip/createTrip`;

      if (imageUri && !imageUri.startsWith('http')) {
        if (Platform.OS === 'web') {
          const formData = new FormData();
          formData.append('name', name);
          formData.append('title', title);
          formData.append('desc', desc);
          formData.append('categories', categories);
          formData.append('fromDate', fromDate);
          formData.append('toDate', toDate);
          formData.append('githubURL', githubURL || 'https://github.com');
          formData.append('instaURL', instaURL || 'https://instagram.com');
          formData.append('locationURL', locationURL || 'https://maps.google.com');

          const imageResponse = await fetch(imageUri);
          const blob = await imageResponse.blob();
          const filename = imageUri.split('/').pop() || 'upload.jpg';
          // @ts-ignore
          formData.append('tripImage', blob, filename);

          const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
          });

          const data = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw new Error(data.message || 'Error saving trip record.');
          }
        } else {
          const filename = imageUri.split('/').pop() || 'upload.jpg';
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : `image/jpeg`;

          // Native (iOS/Android) Upload Logic
          const response = await FileSystem.uploadAsync(endpoint, imageUri, {
            fieldName: 'tripImage',
            httpMethod: 'POST',
            uploadType: FileSystem.FileSystemUploadType?.MULTIPART || 1,
            mimeType: type,
            parameters: {
              name,
              title,
              desc,
              categories,
              fromDate,
              toDate,
              githubURL: githubURL || 'https://github.com',
              instaURL: instaURL || 'https://instagram.com',
              locationURL: locationURL || 'https://maps.google.com',
            },
          });

          let data;
          try {
             data = JSON.parse(response.body);
          } catch(e) {
             throw new Error(`Server returned non-JSON response: ${response.status} ${response.body.substring(0, 100)}`);
          }

          if (response.status < 200 || response.status >= 300) {
            throw new Error(data.message || `Error saving trip record. Status: ${response.status}`);
          }
        }
      } else {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('title', title);
        formData.append('desc', desc);
        formData.append('categories', categories);
        formData.append('fromDate', fromDate);
        formData.append('toDate', toDate);
        formData.append('githubURL', githubURL || 'https://github.com');
        formData.append('instaURL', instaURL || 'https://instagram.com');
        formData.append('locationURL', locationURL || 'https://maps.google.com');

        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || 'Error saving trip record.');
        }
      }

      setToastMsg(`Trip ${isEditMode ? 'updated' : 'created'} successfully 🎉`);
      setToastVisible(true);
      refetchTrips();

      setTimeout(() => {
        navigation.goBack();
      }, 1500);
    } catch (err: any) {
      const errorMsg = err?.data?.message || err?.message || JSON.stringify(err);
      setToastMsg(errorMsg.substring(0, 100)); // Limit length for toast
      setToastVisible(true);
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#1E1B4B" />
        </TouchableOpacity>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          {isEditMode ? 'Edit Trip' : 'Create Trip'}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* IMAGE PICKER */}
        <TouchableOpacity onPress={handlePickImage} activeOpacity={0.8} style={styles.imageSelector}>
          {imageUri ? (
            <View style={styles.imageWrapper}>
              <Image source={{ uri: imageUri }} style={styles.selectedImage} />
              <View style={styles.changeOverlay}>
                <Ionicons name="camera" size={24} color="#fff" />
                <Text style={styles.changeText}>Change Image</Text>
              </View>
            </View>
          ) : (
            <View style={styles.placeholderWrapper}>
              <Ionicons name="image-outline" size={32} color="#94A3B8" />
              <Text style={styles.placeholderText}>Select Trip Cover Image</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* FORM INPUTS */}
        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>Trip Title *</Text>
          <TextInput
            placeholder="e.g. Romantic Gondola Rides"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.inputLabel}>Country / Location *</Text>
          <TextInput
            placeholder="e.g. Venice, Italy"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.inputLabel}>Categories / Tags *</Text>
          <TextInput
            placeholder="e.g. Beach, Romance, Culture"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={categories}
            onChangeText={setCategories}
          />

          <View style={styles.rowInputs}>
            <View style={styles.flexHalf}>
              <Text style={styles.inputLabel}>Start Date *</Text>
              <TextInput
                placeholder="e.g. 2026-06-01"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={fromDate}
                onChangeText={setFromDate}
              />
            </View>
            <View style={[styles.flexHalf, { marginLeft: 12 }]}>
              <Text style={styles.inputLabel}>End Date *</Text>
              <TextInput
                placeholder="e.g. 2026-06-10"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={toDate}
                onChangeText={setToDate}
              />
            </View>
          </View>

          <Text style={styles.inputLabel}>Trip Overview / Description *</Text>
          <TextInput
            placeholder="Provide a brief summary of the itinerary details..."
            placeholderTextColor="#94A3B8"
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={4}
            value={desc}
            onChangeText={setDesc}
          />

          <Text style={styles.inputLabel}>Google Maps Link</Text>
          <TextInput
            placeholder="https://maps.google.com/..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={locationURL}
            onChangeText={setLocationURL}
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>Instagram Post Link</Text>
          <TextInput
            placeholder="https://instagram.com/..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={instaURL}
            onChangeText={setInstaURL}
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>GitHub Link</Text>
          <TextInput
            placeholder="https://github.com/..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={githubURL}
            onChangeText={setGithubURL}
            autoCapitalize="none"
          />

          {/* SAVE BUTTON */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={isSaving}
            activeOpacity={0.9}
            style={styles.saveBtn}
          >
            <LinearGradient colors={['#818CF8', '#6366F1']} style={styles.saveGradient}>
              {isSaving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>{isEditMode ? 'Update Trip' : 'Publish Trip'}</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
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

export default AdminTripForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EEF2F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontWeight: '800',
    color: '#1E1B4B',
  },
  scrollContent: {
    paddingBottom: 60,
  },
  imageSelector: {
    marginHorizontal: 20,
    marginTop: 20,
    height: 180,
    borderRadius: 25,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    backgroundColor: '#F8F7FC',
  },
  placeholderWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },
  imageWrapper: {
    flex: 1,
    position: 'relative',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  changeOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
  },
  formContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 18,
    paddingHorizontal: 16,
    height: 52,
    color: '#1E1B4B',
    marginBottom: 16,
    fontSize: 15,
  },
  rowInputs: {
    flexDirection: 'row',
  },
  flexHalf: {
    flex: 1,
  },
  textArea: {
    height: 120,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  saveBtn: {
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 10,
    elevation: 3,
  },
  saveGradient: {
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  snackbar: {
    backgroundColor: '#1E1B4B',
    borderRadius: 15,
  },
});
