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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Card, Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useGetProfileQuery, useAddProfileMutation, useUpdateProfileMutation } from './redux/profile.api';
import { API_BASE_URL } from './redux/apiConfig';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';

const AdminProfileForm = () => {
  const navigation = useNavigation();

  // Queries and Mutations
  const { data: profileData, refetch: refetchProfile } = useGetProfileQuery();
  const [addProfile] = useAddProfileMutation();
  const [updateProfile] = useUpdateProfileMutation();

  const profile = profileData?.result?.[0];
  const isEditMode = !!profile;

  // Form State
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [dob, setDob] = useState('');
  const [mobile, setMobile] = useState('');
  const [githubURL, setGithubURL] = useState('');
  const [instaURL, setInstaURL] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  // UI State
  const [isSaving, setIsSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setTitle(profile.title || '');
      setCaption(profile.caption || '');
      setDob(profile.dob || '');
      setMobile(profile.mobile || '');
      setGithubURL(profile.githubURL || '');
      setInstaURL(profile.instaURL || '');
      setImageUri(profile.profileImage || null);
    }
  }, [profile]);

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Media library access permission is required to upload images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name || !title || !caption || !mobile) {
      setToastMsg('Please fill in Name, Title, Caption, and Mobile.');
      setToastVisible(true);
      return;
    }

    try {
      setIsSaving(true);
      const endpoint = isEditMode
        ? `${API_BASE_URL}/api/admin/updateProfile`
        : `${API_BASE_URL}/api/admin/createProfile`;

      const method = isEditMode ? 'PUT' : 'POST';

      if (imageUri && !imageUri.startsWith('http')) {
        if (Platform.OS === 'web') {
          const formData = new FormData();
          formData.append('name', name);
          formData.append('title', title);
          formData.append('caption', caption);
          formData.append('dob', dob);
          formData.append('mobile', mobile);
          formData.append('githubURL', githubURL);
          formData.append('instaURL', instaURL);

          const imageResponse = await fetch(imageUri);
          const blob = await imageResponse.blob();
          const filename = imageUri.split('/').pop() || 'profile.jpg';
          // @ts-ignore
          formData.append('profileImage', blob, filename);

          const response = await fetch(endpoint, {
            method: method,
            body: formData,
          });

          const data = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw new Error(data.message || 'Error saving profile record.');
          }
        } else {
          const filename = imageUri.split('/').pop() || 'profile.jpg';
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : `image/jpeg`;

          // Native Upload Logic
          const response = await FileSystem.uploadAsync(endpoint, imageUri, {
            fieldName: 'profileImage',
            httpMethod: method,
            uploadType: FileSystem.FileSystemUploadType?.MULTIPART || 1,
            mimeType: type,
            parameters: {
              name,
              title,
              caption,
              dob,
              mobile,
              githubURL,
              instaURL,
            },
          });

          let data;
          try {
             data = JSON.parse(response.body);
          } catch(e) {
             throw new Error(`Server returned non-JSON response: ${response.status} ${response.body.substring(0, 100)}`);
          }

          if (response.status < 200 || response.status >= 300) {
            throw new Error(data.message || `Error saving profile record. Status: ${response.status}`);
          }
        }
      } else {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('title', title);
        formData.append('caption', caption);
        formData.append('dob', dob);
        formData.append('mobile', mobile);
        formData.append('githubURL', githubURL);
        formData.append('instaURL', instaURL);

        const response = await fetch(endpoint, {
          method: method,
          body: formData,
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || 'Error saving profile record.');
        }
      }

      setToastMsg(`Profile ${isEditMode ? 'updated' : 'created'} successfully 🎉`);
      setToastVisible(true);
      refetchProfile();

      setTimeout(() => {
        navigation.goBack();
      }, 1500);
    } catch (err: any) {
      const errorMsg = err?.data?.message || err?.message || JSON.stringify(err);
      setToastMsg(errorMsg.substring(0, 100));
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
          {isEditMode ? 'Edit Profile' : 'Create Profile'}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* IMAGE PICKER */}
        <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage} activeOpacity={0.8}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="person-circle-outline" size={40} color="#6B7280" />
              <Text style={styles.imagePlaceholderText}>Upload Profile Picture</Text>
            </View>
          )}
          <View style={styles.editIconBadge}>
            <Ionicons name="camera" size={16} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* INPUT FIELDS */}
        <Card style={styles.formCard}>
          <Card.Content>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. John Doe"
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Explorer & Photographer"
                placeholderTextColor="#9CA3AF"
                value={title}
                onChangeText={setTitle}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Caption *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Write a short bio about yourself..."
                placeholderTextColor="#9CA3AF"
                value={caption}
                onChangeText={setCaption}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 1990-01-01"
                placeholderTextColor="#9CA3AF"
                value={dob}
                onChangeText={setDob}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mobile *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. +1 234 567 8900"
                placeholderTextColor="#9CA3AF"
                value={mobile}
                onChangeText={setMobile}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Instagram URL</Text>
              <TextInput
                style={styles.input}
                placeholder="https://instagram.com/..."
                placeholderTextColor="#9CA3AF"
                value={instaURL}
                onChangeText={setInstaURL}
                keyboardType="url"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>GitHub URL</Text>
              <TextInput
                style={styles.input}
                placeholder="https://github.com/..."
                placeholderTextColor="#9CA3AF"
                value={githubURL}
                onChangeText={setGithubURL}
                keyboardType="url"
              />
            </View>
          </Card.Content>
        </Card>

        {/* SUBMIT BUTTON */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={isSaving}
          activeOpacity={0.9}
          style={styles.submitBtnContainer}
        >
          <LinearGradient
            colors={isSaving ? ['#9CA3AF', '#6B7280'] : ['#818CF8', '#4F46E5']}
            style={styles.submitBtnGradient}
          >
            {isSaving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitBtnText}>{isEditMode ? 'Update Profile' : 'Create Profile'}</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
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

export default AdminProfileForm;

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
    paddingTop: 20,
    paddingBottom: 15,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitle: {
    fontWeight: '800',
    color: '#1E1B4B',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 60,
  },
  imagePicker: {
    alignSelf: 'center',
    marginBottom: 30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#4F46E5',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  previewImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  imagePlaceholderText: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  editIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4F46E5',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#F8F7FC',
  },
  formCard: {
    borderRadius: 24,
    backgroundColor: '#fff',
    elevation: 2,
    paddingVertical: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1E1B4B',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitBtnContainer: {
    marginTop: 30,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#4F46E5',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  submitBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  snackbar: {
    backgroundColor: '#1E1B4B',
    borderRadius: 15,
  },
});
