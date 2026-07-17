import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView, useAnimationState } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

const ClientPortalButton = ({ onPress }: { onPress: () => void }) => {
  const animationState = useAnimationState({
    normal: { scale: 1 },
    pressed: { scale: 0.92 },
  });

  return (
    <View style={styles.container}>
      <MotiView
        from={{ translateY: 0 }}
        animate={{ translateY: -8 }}
        transition={{
          loop: true,
          type: 'timing',
          duration: 2000,
        }}
      >
        <Pressable
          onPressIn={() => animationState.transitionTo('pressed')}
          onPressOut={() => {
            animationState.transitionTo('normal');
            onPress();
          }}
        >
          <MotiView state={animationState} style={styles.cardWrapper}>
            {/* The main card body */}
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.95)', 'rgba(255, 255, 255, 0.8)']}
              style={styles.card}
            >
              <View style={styles.leftSection}>
                <View style={styles.iconCircle}>
                  <Ionicons name="airplane" size={20} color="#0EA5E9" style={styles.airplaneIcon} />
                </View>
                <View style={styles.textGroup}>
                  <Text style={styles.title}>Client Access</Text>
                  <Text style={styles.subtitle}>Boarding Pass ✈️</Text>
                </View>
              </View>

              {/* The perforated separator */}
              <View style={styles.separatorContainer}>
                <View style={styles.notchTop} />
                <View style={styles.dashedLine} />
                <View style={styles.notchBottom} />
              </View>

              <View style={styles.rightSection}>
                <Ionicons name="arrow-forward" size={24} color="#0EA5E9" />
              </View>
            </LinearGradient>
          </MotiView>
        </Pressable>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 90,
    left: 20,
    right: 20,
    alignItems: 'center',
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 8,
  },
  cardWrapper: {
    width: 300,
    height: 70,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  card: {
    flex: 1,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  airplaneIcon: {
    transform: [{ rotate: '45deg' }],
  },
  textGroup: {
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 2,
  },
  separatorContainer: {
    width: 20,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notchTop: {
    position: 'absolute',
    top: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F8F7FC', // matches Home.tsx background
  },
  notchBottom: {
    position: 'absolute',
    bottom: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F8F7FC',
  },
  dashedLine: {
    height: '80%',
    width: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
  },
  rightSection: {
    width: 60,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(14, 165, 233, 0.05)',
  }
});

export default ClientPortalButton;
