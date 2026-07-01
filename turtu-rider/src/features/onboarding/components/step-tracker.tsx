import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';

type StepTrackerProps = {
  currentStep: number;
  totalSteps: number;
};

export function StepTracker({ currentStep, totalSteps }: StepTrackerProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, i) => {
        const isActive = i + 1 === currentStep;
        const isDone = i + 1 < currentStep;

        return (
          <View
            key={i}
            style={[
              styles.segment,
              {
                backgroundColor: isActive
                  ? theme.palette.amber
                  : isDone
                  ? theme.palette.forest
                  : theme.colors.border,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 14,
  },
  segment: {
    flex: 1,
    height: 5,
    borderRadius: 999,
  },
});
