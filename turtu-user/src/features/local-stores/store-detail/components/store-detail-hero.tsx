import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Share2, Heart, MapPin, Camera } from '@/icons';
import { useTheme } from '@/theme';

import { Image } from 'react-native';

type StoreDetailHeroProps = {
  storeName: string;
  emoji: string;
  image?: any;
  hasCover?: boolean;
  neighbourhood: string;
  distanceKm: number;
  photoCount: number;
  onPhotos: () => void;
};

export function StoreDetailHero({
  storeName,
  emoji,
  image,
  hasCover,
  neighbourhood,
  distanceKm,
  photoCount,
  onPhotos,
}: StoreDetailHeroProps) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    // hero sits behind the identity card (which has zIndex: 3)
    <View style={styles.hero}>
      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        {image ? (
          <Image source={image} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        ) : (
          <View style={[styles.heroBg, { backgroundColor: theme.colors.bgCake }]} />
        )}
      </View>

      {/* Store emoji centred, only if no cover image */}
      {!image && <ThemedText style={styles.heroEmoji}>{emoji}</ThemedText>}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 200,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,              // hero sits behind the identity card (which has zIndex: 3)
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
  },
  heroEmoji: {
    fontSize: 100,
    zIndex: 0,
  },
});
