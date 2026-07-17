import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ClientAuthContext } from '../../contexts/ClientAuthContext';
import { clientApi } from '../../services/clientApi';

const EditProfile = ({ navigation }: any) => {
  const { client, token, updateClientState } = useContext(ClientAuthContext);
  
  const [fullName, setFullName] = useState(client?.fullName || '');
  const [phone, setPhone] = useState(client?.phone || '');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!fullName) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    setLoading(true);
    try {
      if (token) {
        const res = await clientApi.updateProfile(token, { fullName, phone });
        if (res.success) {
          updateClientState(res.client);
          Alert.alert('Success', 'Profile updated successfully', [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]);
        }
      }
    } catch (error: any) {
      Alert.alert('Update Failed', error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#F3F4F6', '#E5E7EB']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
             <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Profile</Text>
        </View>

        <View style={styles.card}>
          <TextInput
            label="Full Name"
            mode="outlined"
            value={fullName}
            onChangeText={setFullName}
            style={styles.input}
            outlineColor="#D1D5DB"
            activeOutlineColor="#4F46E5"
            left={<TextInput.Icon icon="account" />}
          />

          <TextInput
            label="Phone Number"
            mode="outlined"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
            outlineColor="#D1D5DB"
            activeOutlineColor="#4F46E5"
            left={<TextInput.Icon icon="phone" />}
          />

          <TextInput
            label="Email Address"
            mode="outlined"
            value={client?.email}
            disabled
            style={[styles.input, { opacity: 0.7 }]}
            left={<TextInput.Icon icon="email" />}
            right={<TextInput.Icon icon="lock" />}
          />
          <Text style={styles.noteText}>Email address cannot be changed directly.</Text>

          <TouchableOpacity style={styles.updateButton} onPress={handleUpdate} disabled={loading}>
            <LinearGradient colors={['#4F46E5', '#6366F1']} style={styles.gradientButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save Changes</Text>}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, padding: 20 },
  backButton: { position: 'absolute', top: -5, left: 0, zIndex: 10, padding: 10 },
  header: { marginBottom: 30, alignItems: 'center', marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  card: { backgroundColor: '#ffffff', borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 5 },
  input: { backgroundColor: '#F9FAFB', marginBottom: 16 },
  noteText: { fontSize: 12, color: '#6B7280', marginTop: -10, marginBottom: 20, marginLeft: 5 },
  updateButton: { borderRadius: 12, overflow: 'hidden', marginTop: 10 },
  gradientButton: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
});

export default EditProfile;
