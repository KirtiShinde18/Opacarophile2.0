import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Text, Dimensions, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, IconButton, Button, Dialog, Portal } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AppNavigation } from '../../types/Navigations';
import { useGetDaysByTripQuery, useCreateDayMutation, useDeleteDayMutation, useUpdateDayMutation } from '../redux/itinerary.api';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SkeletonLoader } from '../components';

const { width } = Dimensions.get('window');

const DailyItineraryList = () => {
  const navigation = useNavigation<AppNavigation>();
  const route = useRoute<any>();
  const { tripId } = route.params || {};

  const { data: daysData, isLoading, refetch } = useGetDaysByTripQuery(tripId, { skip: !tripId });
  const [createDay, { isLoading: isCreating }] = useCreateDayMutation();
  const [updateDay, { isLoading: isUpdating }] = useUpdateDayMutation();
  const [deleteDay] = useDeleteDayMutation();

  const [visible, setVisible] = useState(false);
  const [editingDay, setEditingDay] = useState<any>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const days = daysData?.data || [];

  const handleOpenEdit = (day: any) => {
    setEditingDay(day);
    setNewTitle(day.title || '');
    setNewDate(day.date ? new Date(day.date) : new Date());
    setVisible(true);
  };

  const handleOpenAdd = () => {
    setEditingDay(null);
    setNewTitle('');
    setNewDate(new Date());
    setVisible(true);
  };

  const handleSaveDay = async () => {
    if (!newTitle) {
      alert("Day Name is required!");
      return;
    }
    
    const formattedDate = newDate.toISOString().split('T')[0];

    try {
      if (editingDay) {
        await updateDay({ id: editingDay._id, body: { title: newTitle, date: formattedDate } }).unwrap();
      } else {
        const dayNumber = days.length > 0 ? Math.max(...days.map(d => d.dayNumber)) + 1 : 1;
        await createDay({ tripId, dayNumber, title: newTitle, date: formattedDate }).unwrap();
      }
      setVisible(false);
      setEditingDay(null);
      setNewTitle('');
    } catch (e: any) {
      alert(`Failed to save day: ${e?.data?.message || e.message}`);
    }
  };

  const handleDelete = (id: string) => {
    deleteDay(id);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <SkeletonLoader height={100} style={{ marginBottom: 15 }} />
        <SkeletonLoader height={100} style={{ marginBottom: 15 }} />
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1E1B4B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Itinerary</Text>
        <TouchableOpacity onPress={handleOpenAdd} style={styles.addButton}>
          <Ionicons name="add" size={24} color="#1E1B4B" />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {days.map((day) => (
          <TouchableOpacity 
            key={day._id}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('DayDetails', { dayId: day._id, tripId })}
          >
            <LinearGradient
              colors={['#ffffff', '#f8f7fc']}
              style={styles.dayCard}
            >
              <View style={styles.dayInfo}>
                <View style={styles.dayBadge}>
                  <Text style={styles.dayBadgeText}>Day {day.dayNumber}</Text>
                </View>
                <Text style={styles.dayTitle}>{day.title}</Text>
                <Text style={styles.dayDate}>{new Date(day.date).toDateString()}</Text>
              </View>
              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => handleOpenEdit(day)} style={{ marginRight: 15 }}>
                  <Ionicons name="pencil" size={20} color="#6366F1" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(day._id)}>
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="#818CF8" style={{ marginLeft: 10 }} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        {days.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={60} color="#CBD5E1" />
            <Text style={styles.emptyText}>No days planned yet</Text>
            <Button mode="contained" onPress={handleOpenAdd} style={styles.emptyButton}>
              Add First Day
            </Button>
          </View>
        )}
      </ScrollView>

      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)} style={styles.dialog}>
          <Dialog.Title>{editingDay ? "Edit Day" : "Add New Day"}</Dialog.Title>
          <Dialog.Content>
            <TextInput
              style={styles.input}
              placeholder="Day Name (e.g. Jaipur Sightseeing)"
              value={newTitle}
              onChangeText={setNewTitle}
              placeholderTextColor="#94A3B8"
            />
            
            <TouchableOpacity onPress={() => setShowPicker(true)} style={[styles.input, { justifyContent: 'center' }]}>
              <Text style={{ color: newDate ? '#1E1B4B' : '#94A3B8', fontSize: 16 }}>
                {newDate.toDateString()}
              </Text>
            </TouchableOpacity>

            {showPicker && (
              <DateTimePicker
                value={newDate}
                mode="date"
                display="default"
                onChange={(event, date) => {
                  setShowPicker(false);
                  if (date) setNewDate(date);
                }}
              />
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)} textColor="#64748B">Cancel</Button>
            <Button onPress={handleSaveDay} loading={isCreating || isUpdating} textColor="#6366F1">
              {editingDay ? "Update Day" : "Add Day"}
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: { flex: 1, padding: 20, backgroundColor: '#F8F7FC' },
  container: { flex: 1, backgroundColor: '#F8F7FC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 10 },
  backButton: { padding: 8, backgroundColor: '#FFFFFF', borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  addButton: { padding: 8, backgroundColor: '#EEF2FF', borderRadius: 12 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1E1B4B' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  dayCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderRadius: 20, marginBottom: 15, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  dayInfo: { flex: 1 },
  dayBadge: { backgroundColor: '#EEF2FF', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, alignSelf: 'flex-start', marginBottom: 8 },
  dayBadgeText: { color: '#6366F1', fontSize: 12, fontWeight: '700' },
  dayTitle: { fontSize: 18, fontWeight: '700', color: '#1E1B4B', marginBottom: 4 },
  dayDate: { fontSize: 14, color: '#64748B' },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: '#64748B', marginTop: 15, marginBottom: 20 },
  emptyButton: { backgroundColor: '#6366F1', borderRadius: 12 },
  dialog: { backgroundColor: '#FFFFFF', borderRadius: 24 },
  input: { backgroundColor: '#F1F5F9', borderRadius: 12, padding: 15, marginBottom: 15, fontSize: 16, color: '#1E1B4B' },
});

export default DailyItineraryList;
