import { Image, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/icons';
import { Star } from 'lucide-react-native';
import { useTheme, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

interface AuthHeroProps {
  title?: string;
  subtitle?: string;
}

export function AuthHero({
  title = "Welcome, partner",
  subtitle = "Sign in to start delivering with Turtu"
}: AuthHeroProps) {
  const theme = useTheme();
  const styles = makeStyles(theme);

  return (
    <View style={styles.heroWrap}>
      <LinearGradient
        colors={[theme.palette.forest, theme.palette.pine]}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={[styles.blob, styles.blobTop]} />
      <View style={[styles.blob, styles.blobBottom]} />

      <View style={styles.heroContent}>
        <View style={styles.logoBox}>
          <Image
            source={require('@/assets/images/ridersplashlogo.png')}
            style={styles.splashLogo}
            resizeMode="cover"
          />
        </View>

        <View style={styles.riderTag}>
          <Star color={theme.palette.white} fill={theme.palette.white} size={14} />
          <ThemedText variant="caption" style={styles.riderTagText}>
            Rider Partner
          </ThemedText>
        </View>

        <ThemedText variant="h1" style={styles.heroTitle}>
          {title}
        </ThemedText>
        <ThemedText variant="body" style={styles.heroSub}>
          {subtitle}
        </ThemedText>
      </View>
    </View>
  );
}

function makeStyles(theme: Theme) {
  const { spacing, radii, shadows, typography } = theme;

  return StyleSheet.create({
    heroWrap: {
      paddingTop: 64,
      paddingHorizontal: spacing.xxl,
      paddingBottom: 30,
      position: 'relative',
      overflow: 'hidden',
    },
    blob: {
      position: 'absolute',
      width: spacing[40],
      height: spacing[40],
      borderRadius: spacing[20],
    },
    blobTop: {
      top: -40,
      right: -30,
      backgroundColor: theme.palette.sageAlpha40,
    },
    blobBottom: {
      bottom: -40,
      left: -30,
      width: 130,
      height: 130,
      borderRadius: 65,
      backgroundColor: theme.palette.amberAlpha25,
    },
    heroContent: {
      zIndex: 2,
    },
    logoBox: {
      width: spacing[13],
      height: spacing[13],
      backgroundColor: theme.palette.amber,
      borderRadius: radii.cardLg,
      alignItems: 'center',
      justifyContent: 'center',
      ...shadows.dark,
    },
    riderTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      marginTop: spacing.md,
      backgroundColor: theme.palette.whiteOverlayBorder,
      borderWidth: 1,
      borderColor: theme.palette.whiteOverlayMedium,
      paddingVertical: 4,
      paddingHorizontal: 11,
      borderRadius: radii.pill,
      alignSelf: 'flex-start',
    },
    riderTagText: {
      fontWeight: '700',
      letterSpacing: 1.05,
      textTransform: 'uppercase',
      color: theme.palette.white,
    },
    heroTitle: {
      fontFamily: typography.display.fontFamily,
      fontSize: 27,
      color: theme.palette.white,
      marginTop: spacing.lg,
      letterSpacing: -0.27,
    },
    heroSub: {
      color: theme.palette.whiteOverlay85,
      marginTop: spacing.xs,
    },
    splashLogo: {
      width: spacing[13],
      height: spacing[13],
      borderRadius: radii.cardLg,
    },
  });
}
