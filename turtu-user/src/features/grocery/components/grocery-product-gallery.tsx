import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, useWindowDimensions, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Package } from '@/icons';

interface GroceryProductGalleryProps {
  images: any[];
  isOos: boolean;
  cartQuantity: number;
}

export function GroceryProductGallery({ images, isOos, cartQuantity }: GroceryProductGalleryProps) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const scrollRef = React.useRef<ScrollView>(null);

  return (

      <View style={{ height: 320, backgroundColor: theme.colors.surface, position: 'relative' }}>
        <LinearGradient colors={[theme.colors.warningSurface, theme.colors.warningBorder]} style={StyleSheet.absoluteFill} />
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const slide = Math.round(e.nativeEvent.contentOffset.x / width);
            if (slide !== activeImageIndex) setActiveImageIndex(slide);
          }}
          scrollEventThrottle={16}
          style={{ flex: 1 }}
        >
          {images.length > 0 ? (
            images.map((img, idx) => (
              <View key={idx} style={{ width, height: 320, alignItems: 'center', justifyContent: 'center' }}>
                <Image source={img} style={{ width: 200, height: 200 }} contentFit="contain" />
              </View>
            ))
          ) : (
            <View style={{ width, height: 320, alignItems: 'center', justifyContent: 'center' }}>
              <ThemedText style={{ fontSize: 140 }}>🧈</ThemedText>
            </View>
          )}
        </ScrollView>
        
        {images.length > 1 && (
          <View style={[styles.galleryDots, { flexDirection: 'row', alignItems: 'center', gap: 6 }]}>
            {images.map((_, idx) => (
              <Pressable 
                key={idx} 
                onPress={() => scrollRef.current?.scrollTo({ x: idx * width, animated: true })}
                style={[
                  styles.dot, 
                  activeImageIndex === idx ? styles.dotActive : null, 
                  activeImageIndex === idx ? { backgroundColor: theme.colors.text, borderColor: theme.colors.text } : null
                ]} 
              />
            ))}
          </View>
        )}

        {images.length > 0 && (
          <Row align="center" style={[styles.galleryThumbs, { backgroundColor: theme.colors.surface }]} gap="xs">
            <Icon icon={Package} size="sm" color="textSecondary" style={{ width: 12, height: 12 }} />
            <ThemedText variant="labelStrong" style={{ fontSize: 11 }}>{activeImageIndex + 1} / {images.length}</ThemedText>
          </Row>
        )}

        {isOos && (
          <View style={[StyleSheet.absoluteFill, styles.oosOverlay, { backgroundColor: theme.colors.surface, opacity: 0.85 }]}>
            <View style={[styles.oosText, { borderColor: theme.colors.dangerBorder, backgroundColor: theme.colors.surface }]}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.danger, textTransform: 'uppercase', letterSpacing: 0.5 }}>Out of stock</ThemedText>
            </View>
          </View>
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  galleryDots: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    zIndex: 10,
    justifyContent: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(0,29,47,0.2)',
  },
  dotActive: {
    width: 24,
  },
  galleryThumbs: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
  },
  oosOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 8,
  },
  oosText: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
});
