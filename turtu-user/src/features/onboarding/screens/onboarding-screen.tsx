import React, { useState, useRef, useCallback } from 'react';
import { FlatList, View, Dimensions, TouchableOpacity, Pressable, Animated, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { ArrowRight, Icon } from '@/icons';
import { useTheme, useThemeColor } from '@/theme';
import { useAppDispatch } from '@/store/hooks';
import { markOnboardingSeen } from '@/features/auth/store/auth-slice';
import { secureStorage, StorageKeys } from '@/lib/secure-storage';
import { Hero1Illustration } from '@/features/onboarding/components/hero1-illustration';
import { Hero2Illustration } from '@/features/onboarding/components/hero2-illustration';
import { Hero3Illustration } from '@/features/onboarding/components/hero3-illustration';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const DOT_SIZE = 6;
const DOT_ACTIVE_WIDTH = 28;

const ONBOARDING_SLIDES = [
  {
    id: '1',
    eyebrow: 'FOOD & GROCERY',
    title: 'Biryani by 8.\nBananas by 9.',
    desc: 'From Meghana\'s biryani to your weekend grocery run — order food and essentials and have them at your door in minutes, not hours.',
    image: undefined,
    eyebrowColor: 'warning' as const,
  },
  {
    id: '2',
    eyebrow: 'PARCEL DELIVERY',
    title: 'Skip the\ncourier office.',
    desc: 'Send documents, gifts, or forgotten lunchboxes anywhere in Bengaluru. Pickup at your door. Live tracking. OTP delivery.',
    image: undefined,
    eyebrowColor: 'primary' as const,
  },
  {
    id: '3',
    eyebrow: 'LOCAL STORES',
    title: 'Your neighbourhood\nshops, online.',
    desc: 'The saree shop on 80ft Road. The bookstore in Indiranagar. The art store you walked past yesterday. All here. All deliverable.',
    image: undefined,
    eyebrowColor: 'steel' as const,
  },
];

function SlideView({ item }: { item: (typeof ONBOARDING_SLIDES)[number] }) {
  const theme = useTheme();
  const eyebrowHex = useThemeColor(item.eyebrowColor);
  const [firstLine, ...rest] = item.title.split('\n');

  return (
    <View style={{ width: SCREEN_WIDTH, flex: 1 }}>
      <View style={{ height: '70%' }}>
        {item.id === '1' && <Hero1Illustration />}
        {item.id === '2' && <Hero2Illustration />}
        {item.id === '3' && <Hero3Illustration />}
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.surface,
          borderTopLeftRadius: theme.radii.sheet,
          borderTopRightRadius: theme.radii.sheet,
          marginTop: -theme.spacing['4'],
          paddingTop: theme.spacing['10'],
          paddingHorizontal: theme.spacing['6'],
          paddingBottom: theme.spacing.xl,
          ...theme.shadows.sheet,
        }}
      >
        <Stack gap="md">
          <Row align="center" gap="sm">
            <View
              style={{
                width: DOT_SIZE,
                height: DOT_SIZE,
                borderRadius: theme.radii.pill,
                backgroundColor: eyebrowHex,
              }}
            />
            <ThemedText variant="label" style={{ color: eyebrowHex }}>
              {item.eyebrow}
            </ThemedText>
          </Row>

          <View>
            <ThemedText variant="h1">{firstLine}</ThemedText>
            {rest.length > 0 && (
              <View style={{ transform: [{ skewX: '-8deg' }] }}>
                <ThemedText variant="h1" style={{ fontStyle: 'italic', color: eyebrowHex }}>
                  {rest.join('\n')}
                </ThemedText>
              </View>
            )}
          </View>

          <ThemedText variant="body" color="textSecondary">
            {item.desc}
          </ThemedText>
        </Stack>
      </View>
    </View>
  );
}

function DotIndicator({
  count,
  activeIndex,
  onPress,
}: {
  count: number;
  activeIndex: number;
  onPress: (i: number) => void;
}) {
  const theme = useTheme();

  return (
    <Row gap="sm">
      {Array.from({ length: count }).map((_, i) => (
        <TouchableOpacity
          key={i}
          onPress={() => onPress(i)}
          hitSlop={{ top: theme.spacing.md, bottom: theme.spacing.md, left: theme.spacing.md, right: theme.spacing.md }}
          style={{
            height: DOT_SIZE,
            width: activeIndex === i ? DOT_ACTIVE_WIDTH : DOT_SIZE,
            borderRadius: theme.radii.pill,
            backgroundColor: activeIndex === i ? theme.colors.text : theme.colors.divider,
          }}
        />
      ))}
    </Row>
  );
}

export function OnboardingScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const flatListRef = useRef<FlatList>(null);
  const theme = useTheme();
  const arrowAnim = useRef(new Animated.Value(0)).current;

  const [currentIndex, setCurrentIndex] = useState(0);
  const isLastSlide = currentIndex === ONBOARDING_SLIDES.length - 1;

  const goToLogin = async () => {
    await secureStorage.setItem(StorageKeys.hasSeenOnboarding, 'true');
    dispatch(markOnboardingSeen());
    router.replace('/(auth)/login');
  };

  const animateArrow = useCallback(() => {
    Animated.sequence([
      Animated.timing(arrowAnim, { toValue: 6, duration: 100, useNativeDriver: true }),
      Animated.timing(arrowAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
    ]).start();
  }, [arrowAnim]);

  const goToNext = useCallback(() => {
    if (isLastSlide) {
      goToLogin();
    } else {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    }
  }, [isLastSlide, currentIndex, goToLogin]);

  const goToPrev = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
    }
  };

  const goToIndex = (i: number) => {
    flatListRef.current?.scrollToIndex({ index: i, animated: true });
  };

  const insets = useSafeAreaInsets();

  return (
    <Screen padding="none" edges={['top']}>
      {!isLastSlide && (
        <View style={{ position: 'absolute', top: theme.spacing.md, right: theme.spacing.lg, zIndex: 10 }}>
          <TouchableOpacity onPress={goToLogin}>
            <ThemedText variant="bodyStrong" color="textSecondary">Skip</ThemedText>
          </TouchableOpacity>
        </View>
      )}

      {currentIndex > 0 && (
        <TouchableOpacity
          style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '25%', zIndex: 5 }}
          onPress={goToPrev}
          activeOpacity={1}
        />
      )}

      <TouchableOpacity
        style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '25%', zIndex: 5 }}
        onPress={goToNext}
        activeOpacity={1}
      />

      <View style={{ flex: 1 }}>
        <FlatList
          ref={flatListRef}
          data={ONBOARDING_SLIDES}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          keyExtractor={(item) => item.id}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
            setCurrentIndex(index);
          }}
          renderItem={({ item }) => <SlideView item={item} />}
        />

        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            paddingBottom: theme.spacing.xl + insets.bottom,
            paddingTop: theme.spacing.md,
            backgroundColor: theme.colors.surface,
          }}
        >
          <Stack gap="xl" align="center">
            <DotIndicator
              count={ONBOARDING_SLIDES.length}
              activeIndex={currentIndex}
              onPress={goToIndex}
            />
            <Pressable
              onPress={() => { animateArrow(); goToNext(); }}
              style={({ pressed }) => [
                {
                  height: 56,
                  paddingHorizontal: theme.spacing['xxl'],
                  borderRadius: 14,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  alignSelf: 'stretch',
                  backgroundColor: isLastSlide ? theme.colors.accent : theme.colors.secondary,
                },
                pressed && { opacity: 0.85 },
                Platform.select({
                  android: {
                    elevation: 8,
                    shadowColor: isLastSlide ? theme.palette.amber : theme.palette.midnight,
                  },
                  default: {
                    shadowColor: isLastSlide ? theme.palette.amber : theme.palette.midnight,
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: isLastSlide ? 0.45 : 0.25,
                    shadowRadius: 16,
                  },
                }),
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
                <ThemedText variant="bodyStrong" style={{ color: isLastSlide ? theme.colors.accentOn : theme.colors.secondaryOn }}>
                  {isLastSlide ? 'Get Started' : 'Next'}
                </ThemedText>
                <Animated.View style={{ transform: [{ translateX: arrowAnim }] }}>
                  <Icon icon={ArrowRight} color={isLastSlide ? theme.colors.accentOn : theme.colors.secondaryOn} size="md" />
                </Animated.View>
              </View>
            </Pressable>
          </Stack>
        </View>
      </View>
    </Screen>
  );
}
