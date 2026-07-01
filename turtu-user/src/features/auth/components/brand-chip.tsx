import { Image } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

export function BrandChip() {
  const { colors, spacing } = useTheme();
  return (
    <Row align="center" gap="xs" style={{ marginBottom: spacing['2xl'] }}>
      <Image
        source={require('@assets/images/splash-logo.png')}
        style={{ width: spacing['6xl'], height: spacing['6xl'] }}
        resizeMode="contain"
      />
      <ThemedText variant="h2" style={{ color: colors.text }}>
        {'Local'}
        <ThemedText variant="bodyEmphasize" style={{ color: colors.accentHover, fontStyle: 'italic' }}>
          {'Bites'}
        </ThemedText>
      </ThemedText>
    </Row>
  );
}
