import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView, useAnimationState } from 'moti';

const ActionButton = ({ icon, label, delay, color }: any) => {
  const animationState = useAnimationState({
    normal: { scale: 1 },
    pressed: { scale: 0.9 },
  });

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500, delay }}
      style={styles.actionWrapper}
    >
      <Pressable
        onPressIn={() => animationState.transitionTo('pressed')}
        onPressOut={() => animationState.transitionTo('normal')}
        style={styles.pressable}
      >
        <MotiView state={animationState} style={[styles.iconContainer, { backgroundColor: color }]}>
          <Ionicons name={icon} size={28} color="#ffffff" />
        </MotiView>
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </MotiView>
  );
};

const QuickActions = () => {
  const actions = [
    { id: '1', icon: 'airplane', label: 'Book Trip', color: '#0EA5E9' },
    { id: '2', icon: 'map', label: 'Packages', color: '#F97316' },
    { id: '3', icon: 'bookmark', label: 'Bookings', color: '#8B5CF6' },
    { id: '4', icon: 'heart', label: 'Wishlist', color: '#EC4899' },
    { id: '5', icon: 'call', label: 'Contact', color: '#10B981' },
    { id: '6', icon: 'chatbubbles', label: 'Chat', color: '#3B82F6' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {actions.map((action, index) => (
          <ActionButton 
            key={action.id} 
            icon={action.icon} 
            label={action.label} 
            color={action.color}
            delay={300 + (index * 100)} 
          />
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 24,
  },
  actionWrapper: {
    width: '30%',
    alignItems: 'center',
  },
  pressable: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    textAlign: 'center',
  }
});

export default QuickActions;
