import { View, type ViewProps } from 'react-native';
import { useTheme, type ColorToken } from '@/theme';

export type ThemedViewProps = ViewProps & {
  background?: ColorToken;
};

export function ThemedView({ style, background = 'background', ...rest }: ThemedViewProps) {
  const theme = useTheme();
  return (
    <View
      style={[{ backgroundColor: theme.colors[background] }, style]}
      {...rest}
    />
  );
}
