import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const ActivityCard = ({ item, index }: any) => {
  return (
    <MotiView 
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ delay: index * 100, type: 'timing' }}
      style={styles.card}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
        <Ionicons name={item.icon} size={24} color={item.color} />
      </View>
      <View style={styles.details}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      {item.amount && <Text style={styles.amount}>{item.amount}</Text>}
    </MotiView>
  );
};

const RecentActivity = () => {
  const activities = [
    { id: '1', title: 'Payment for Paris Trip', time: '2 hours ago', icon: 'card-outline', color: '#10B981', amount: '-$499' },
    { id: '2', title: 'Added Bali to Wishlist', time: 'Yesterday', icon: 'heart-outline', color: '#EC4899' },
    { id: '3', title: 'Booking Confirmed: Swiss Alps', time: '3 days ago', icon: 'checkmark-circle-outline', color: '#0EA5E9' }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <View style={styles.listContainer}>
        {activities.map((activity, index) => (
          <ActivityCard key={activity.id} item={activity} index={index} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 16,
  },
  listContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    color: '#94A3B8',
  },
  amount: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#EF4444',
  }
});

export default RecentActivity;
