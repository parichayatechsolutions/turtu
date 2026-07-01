import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';

import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';
import { StepTracker } from './step-tracker';

type OnboardingHeaderProps = {
  title: string;
  subtitle: string;
  currentStep: number;
  totalSteps: number;
};

export function OnboardingHeader({
  title,
  subtitle,
  currentStep,
  totalSteps,
}: OnboardingHeaderProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.topNav, { borderBottomColor: theme.colors.border, paddingTop: insets.top + 16 }]}>
      <Row align="center" gap="md">
        <Pressable 
          onPress={() => router.back()}
          style={[styles.iconBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceMuted }]}
        >
          <Icon icon={ChevronLeft} size="sm" color={theme.colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText variant="bodyStrong" style={{ fontSize: 16 }}>{title}</ThemedText>
          <ThemedText variant="caption" color="textMuted" style={{ marginTop: 1 }}>
            Step {currentStep} of {totalSteps} · {subtitle}
          </ThemedText>
        </View>
      </Row>
      <StepTracker currentStep={currentStep} totalSteps={totalSteps} />
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'white',
    zIndex: 6,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
