import { StyleSheet, View, Pressable } from 'react-native';
import { Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Bell, ArrowLeft } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';

interface NotificationPrefsBannerProps {
  theme: any;
  onPress: () => void;
}

export function NotificationPrefsBanner({ theme, onPress }: NotificationPrefsBannerProps) {
  return (
    <Pressable onPress={onPress}>
      <LinearGradient
        colors={[theme.palette.midnight, '#002B47']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.prefsBanner}
      >
        <View style={styles.prefsBannerIconContainer}>
          <Icon icon={Bell} size="sm" color="accent" />
        </View>
        <Stack gap="xs" style={{ flex: 1 }}>
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnDark, fontFamily: 'Fraunces' }}>
            Manage notification preferences
          </ThemedText>
          <ThemedText variant="caption" style={{ color: 'rgba(255,255,255,0.70)' }}>
            Push · Email · SMS · WhatsApp · Granular per category
          </ThemedText>
        </Stack>
        <Icon icon={ArrowLeft} size="sm" color="accent" style={{ transform: [{ rotate: '180deg' }] }} />
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  prefsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 14,
    padding: 12,
  },
  prefsBannerIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 192, 31, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
});
