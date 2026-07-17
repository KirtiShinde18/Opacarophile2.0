import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { ItineraryLocation } from '../../../types/Itinerary';
import { getOfficialLocationImage } from '../../../utils/imageService';
import { getFullImageUrl } from '../../redux/apiConfig';

interface Props {
  item: ItineraryLocation;
  isActive: boolean;
  onDrag: () => void;
  onEdit: () => void;
  onDelete: () => void;
  index: number;
}

// A beautiful, low-resolution placeholder blurhash to show while the image loads
const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

const ItineraryLocationCardComponent = ({ item, isActive, onDrag, onEdit, onDelete, index }: Props) => {
  const isCustom = !item.placeId;
  const name = isCustom ? item.customName : item.placeId?.title;
  const address = isCustom ? item.address : item.placeId?.name;

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const resolveImage = async () => {
      setIsLoading(true);
      if (isCustom && item.customImage) {
        if (isMounted) {
          setImageUrl(item.customImage.startsWith('http') ? item.customImage : getFullImageUrl(item.customImage));
          setIsLoading(false);
        }
        return;
      }

      if (!isCustom && item.placeId?.image) {
        if (isMounted) {
          setImageUrl(getFullImageUrl(item.placeId.image));
          setIsLoading(false);
        }
        return;
      }
      
      const wikiImage = await getOfficialLocationImage(name);
      if (isMounted) {
        setImageUrl(wikiImage);
        setIsLoading(false);
      }
    };

    resolveImage();
    
    return () => {
      isMounted = false;
    };
  }, [isCustom, item.placeId?.image, name, item.customImage]);

  return (
    <TouchableOpacity
      onLongPress={onDrag}
      disabled={isActive}
      activeOpacity={0.9}
      style={[
        styles.cardContainer,
        {
          transform: [{ scale: isActive ? 1.02 : 1 }],
          shadowOpacity: isActive ? 0.2 : 0.08,
        },
      ]}
    >
      {/* Dynamic Destination Image */}
      <View style={styles.imageContainer}>
        {isLoading ? (
          <View style={[styles.image, styles.loadingContainer]}>
            <ActivityIndicator size="large" color="#0EA5E9" />
          </View>
        ) : (
          <Image
            source={{ uri: imageUrl || 'https://placehold.co/800x600/e2e8f0/475569?text=No+Image' }}
            style={styles.image}
            contentFit="cover"
            transition={500}
            placeholder={blurhash}
            cachePolicy="memory-disk"
            onError={(e) => {
              console.warn(`Failed to load image for ${name}: ${imageUrl}`, e);
            }}
          />
        )}
        
        {/* Gradient overlay for better text readability */}
        <LinearGradient
          colors={['transparent', 'rgba(15, 23, 42, 0.8)']}
          style={styles.gradient}
        />

        {/* Location Pin & Name over image */}
        <View style={styles.imageTextContainer}>
          <View style={styles.pinContainer}>
            <Ionicons name="location" size={16} color="#0EA5E9" />
            <Text style={styles.imageTitle} numberOfLines={1}>
              {name}
            </Text>
          </View>
        </View>

        {/* Action buttons absolutely positioned on top right */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
            <View style={styles.actionIconBg}>
              <Ionicons name="pencil" size={16} color="#6366F1" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
            <View style={styles.actionIconBg}>
              <Ionicons name="trash" size={16} color="#EF4444" />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailsContainer}>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={18} color="#6366F1" />
          <Text style={styles.timeText}>{item.visitTime || 'Flexible Time'}</Text>
          <View style={styles.spacer} />
          {/* Drag Handle */}
          <Ionicons name="reorder-two-outline" size={24} color="#94A3B8" />
        </View>

        <Text style={styles.addressText} numberOfLines={2}>
          {address}
        </Text>

        {item.description ? (
          <View style={styles.descriptionCard}>
            <View style={styles.descriptionHeader}>
              <Text style={styles.descriptionIcon}>✨</Text>
              <Text style={styles.descriptionTitle}>About this place</Text>
            </View>
            <Text style={styles.descriptionText} numberOfLines={3}>
              "{item.description}"
            </Text>
          </View>
        ) : null}

        {item.notes ? (
          <View style={styles.notesContainer}>
            <Text style={styles.notesText} numberOfLines={3}>
              {item.notes}
            </Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

// React.memo prevents re-rendering of cards that didn't change during drag/drop operations
export const ItineraryLocationCard = React.memo(ItineraryLocationCardComponent, (prev, next) => {
  return (
    prev.item._id === next.item._id &&
    prev.isActive === next.isActive &&
    prev.item.visitTime === next.item.visitTime &&
    prev.item.notes === next.item.notes &&
    prev.index === next.index
  );
});

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden', // Ensures the image rounded corners match the container
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 4,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 80,
  },
  imageTextContainer: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    right: 16,
  },
  pinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 6,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  actionButtonsContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 8,
  },
  actionIconBg: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailsContainer: {
    padding: 16,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1B4B',
    marginLeft: 6,
  },
  spacer: {
    flex: 1,
  },
  addressText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 8,
  },
  notesContainer: {
    backgroundColor: '#EEF2FF',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#6366F1',
  },
  notesText: {
    color: '#4338CA',
    fontSize: 12,
    fontStyle: 'italic',
  },
  descriptionCard: {
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#FEF08A',
  },
  descriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  descriptionIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  descriptionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B45309',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
    fontStyle: 'italic',
    fontWeight: '500',
  },
});
