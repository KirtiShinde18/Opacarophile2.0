import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ClientAuthContext } from '../../contexts/ClientAuthContext';
import { clientApi } from '../../services/clientApi';

const ChangePassword = ({ navigation }: any) => {
  const { token } = useContext(ClientAuthContext);
  
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'New password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      if (token) {
        const res = await clientApi.changePassword(token, { oldPassword, newPassword });
        if (res.success) {
          Alert.alert('Success', 'Password changed successfully', [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]);
        }
      }
    } catch (error: any) {
      Alert.alert('Change Failed', error.message || 'Something went wrong');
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
          <Text style={styles.title}>Change Password</Text>
        </View>

        <View style={styles.card}>
          <TextInput
            label="Current Password"
            mode="outlined"
            value={oldPassword}
            onChangeText={setOldPassword}
            secureTextEntry={!showPassword}
            style={styles.input}
            outlineColor="#D1D5DB"
            activeOutlineColor="#4F46E5"
            left={<TextInput.Icon icon="lock" />}
          />

          <TextInput
            label="New Password"
            mode="outlined"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!showPassword}
            style={styles.input}
            outlineColor="#D1D5DB"
            activeOutlineColor="#4F46E5"
            left={<TextInput.Icon icon="lock-reset" />}
            right={<TextInput.Icon icon={showPassword ? 'eye-off' : 'eye'} onPress={() => setShowPassword(!showPassword)} />}
          />
          
          <TextInput
            label="Confirm New Password"
            mode="outlined"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            style={styles.input}
            outlineColor="#D1D5DB"
            activeOutlineColor="#4F46E5"
            left={<TextInput.Icon icon="lock-check" />}
          />

          <TouchableOpacity style={styles.updateButton} onPress={handleChangePassword} disabled={loading}>
            <LinearGradient colors={['#4F46E5', '#6366F1']} style={styles.gradientButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Update Password</Text>}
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
  updateButton: { borderRadius: 12, overflow: 'hidden', marginTop: 10 },
  gradientButton: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
});

export default ChangePassword;
