import { View } from 'react-native';
import { useTheme, type SpacingToken } from '@/theme';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
  /** Vertical margin token (horizontal orientation only). Default 'lg'. */
  spacing?: SpacingToken;
};

export function Divider({ orientation = 'horizontal', spacing = 'lg' }: DividerProps) {
  const theme = useTheme();
  if (orientation === 'vertical') {
    return (
      <View
        style={{
          width: 1,
          alignSelf: 'stretch',
          backgroundColor: theme.colors.divider,
          marginHorizontal: theme.spacing[spacing],
        }}
      />
    );
  }
  return (
    <View
      style={{
        height: 1,
        alignSelf: 'stretch',
        backgroundColor: theme.colors.divider,
        marginVertical: theme.spacing[spacing],
      }}
    />
  );
}
