import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Explore = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Explore</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1E293B' },
});

export default Explore;
