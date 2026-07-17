import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width - 80;

const reviews = [
  { id: '1', name: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', rating: 5, comment: '"Absolutely incredible experience in Bali. The trip was flawlessly planned!"' },
  { id: '2', name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', rating: 5, comment: '"Best travel app ever. Found a hidden gem in Kyoto thanks to Opacarophile."' },
  { id: '3', name: 'Emma Watson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200', rating: 4, comment: '"Great packages and excellent customer service. Highly recommended!"' }
];

const TestimonialCard = ({ item }: any) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.headerText}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.ratingRow}>
          {[...Array(item.rating)].map((_, i) => (
            <Ionicons key={i} name="star" size={14} color="#F59E0B" />
          ))}
        </View>
      </View>
    </View>
    <Text style={styles.comment}>{item.comment}</Text>
  </View>
);

const Testimonials = () => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % reviews.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <MotiView 
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      style={styles.container}
    >
      <Text style={styles.sectionTitle}>What our travelers say</Text>
      <FlatList 
        ref={flatListRef}
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TestimonialCard item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={ITEM_WIDTH + 20}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 20 }}
        ItemSeparatorComponent={() => <View style={{ width: 20 }} />}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / ITEM_WIDTH);
          setCurrentIndex(index);
        }}
      />
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  card: {
    width: ITEM_WIDTH,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
  },
  comment: {
    fontSize: 15,
    color: '#475569',
    fontStyle: 'italic',
    lineHeight: 22,
  }
});

export default Testimonials;
