import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ClientAuthContext } from '../../contexts/ClientAuthContext';

const ClientProfile = ({ navigation }: any) => {
  const { client, logout } = useContext(ClientAuthContext);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: async () => {
          await logout();
          // Navigation automatically handles state via ClientNavigator
        } 
      }
    ]);
  };

  if (!client) return null;

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#E9D5FF', '#C7D2FE', '#F8F7FC']} style={styles.headerBackground}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#1E1B4B" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{client.fullName.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.userName}>{client.fullName}</Text>
          <Text style={styles.userEmail}>{client.email}</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color="#4F46E5" />
            <Text style={styles.infoText}>{client.phone || 'No phone provided'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color="#4F46E5" />
            <Text style={styles.infoText}>Member since: {new Date(client.createdAt).toLocaleDateString()}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account Settings</Text>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('EditProfile')}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="person-outline" size={22} color="#1F2937" />
            <Text style={styles.menuText}>Edit Profile</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('ChangePassword')}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="lock-closed-outline" size={22} color="#1F2937" />
            <Text style={styles.menuText}>Change Password</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="log-out-outline" size={22} color="#EF4444" />
            <Text style={[styles.menuText, { color: '#EF4444' }]}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FC' }, // Match home bg
  headerBackground: { paddingBottom: 40, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  headerTitle: { color: '#1E1B4B', fontSize: 18, fontWeight: 'bold' },
  avatarContainer: { alignItems: 'center', marginTop: 10 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#6366F1' },
  userName: { color: '#1E1B4B', fontSize: 22, fontWeight: 'bold' },
  userEmail: { color: '#4B5563', fontSize: 14, marginTop: 4 },
  content: { padding: 20, marginTop: -30 },
  infoCard: { backgroundColor: '#ffffff', borderRadius: 20, padding: 20, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  infoText: { marginLeft: 12, fontSize: 15, color: '#4B5563' },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 8 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 16, marginLeft: 4 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: 16, borderRadius: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center' },
  menuText: { marginLeft: 12, fontSize: 16, color: '#1F2937', fontWeight: '500' },
  logoutItem: { marginTop: 10 },
});

export default ClientProfile;
