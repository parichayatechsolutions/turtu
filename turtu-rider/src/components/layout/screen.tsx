import { StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useTheme, type SpacingToken } from '@/theme';

type ScreenProps = ViewProps & {
  /** Apply theme background. Default true. */
  themed?: boolean;
  /** Padding token applied on all sides. Default 'lg'. Use 'none' to opt out. */
  padding?: SpacingToken;
  /** Which safe-area edges to inset. Default ['top', 'bottom']. */
  edges?: Edge[];
};

export function Screen({
  themed = true,
  padding = 'lg',
  edges = ['top', 'bottom'],
  style,
  children,
  ...rest
}: ScreenProps) {
  const theme = useTheme();
  return (
    <SafeAreaView
      edges={edges}
      style={[
        styles.flex,
        themed && { backgroundColor: theme.colors.background },
      ]}
    >
      <View
        style={[
          styles.flex,
          { padding: theme.spacing[padding] },
          style,
        ]}
        {...rest}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
