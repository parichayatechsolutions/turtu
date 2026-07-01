import { View, type ViewProps } from 'react-native';
import { useTheme, type SpacingToken } from '@/theme';

type StackProps = ViewProps & {
  /** Gap between children. */
  gap?: SpacingToken;
  /** Cross-axis alignment. */
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  /** Main-axis alignment. */
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
};

function makeStack(direction: 'row' | 'column') {
  return function Stack({
    gap = 'md',
    align,
    justify,
    style,
    ...rest
  }: StackProps) {
    const theme = useTheme();
    return (
      <View
        style={[
          {
            flexDirection: direction,
            gap: theme.spacing[gap],
            alignItems: align,
            justifyContent: justify,
          },
          style,
        ]}
        {...rest}
      />
    );
  };
}

export const Stack = makeStack('column');
export const Row = makeStack('row');
