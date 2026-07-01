import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import Svg, { Path, Circle } from 'react-native-svg';
import { VehicleType } from '../types';

type VehicleTypeCardProps = {
  type: VehicleType;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
};

function getVehicleIcon(type: VehicleType, color: string) {
  switch (type) {
    case 'bike':
      return (
        <Svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <Circle cx="5.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Circle cx="18.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Path d="M8.5 16.5h7M15.5 16.5l-3-6h-3M12.5 10.5l2-2.5h3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'scooter':
      return (
        <Svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <Circle cx="5.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Circle cx="18.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Path d="M8.5 16.5h7M8 16l1-7h2l3 4h3.5M9 9h4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'ebike':
      return (
        <Svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <Circle cx="5.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Circle cx="18.5" cy="16.5" r="3" stroke={color} strokeWidth="2" />
          <Path d="M8.5 16.5h7M15.5 16.5l-3-6h-3M11 10l-1.5 3h3l-1.5 3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'bicycle':
      return (
        <Svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <Circle cx="5.5" cy="16.5" r="3.2" stroke={color} strokeWidth="2" />
          <Circle cx="18.5" cy="16.5" r="3.2" stroke={color} strokeWidth="2" />
          <Path d="M8.7 16.5h6.6l-3-6.5M9 10h4M12.3 10l2.7-2h2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
  }
}

export function VehicleTypeCard({ type, title, description, selected, onSelect }: VehicleTypeCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onSelect}
      style={({ pressed }) => [
        styles.tile,
        {
          borderColor: selected ? theme.palette.forest : theme.colors.border,
          backgroundColor: selected ? theme.palette.frost : theme.colors.surface,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: selected ? theme.palette.forest : theme.palette.paper,
          },
        ]}
      >
        {getVehicleIcon(type, selected ? 'white' : theme.palette.steel)}
      </View>
      
      <ThemedText variant="bodyStrong" style={{ fontSize: 14 }}>{title}</ThemedText>
      <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2, fontSize: 11 }}>{description}</ThemedText>

      {selected && (
        <View style={[styles.checkBadge, { backgroundColor: theme.palette.forest }]}>
          <Svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <Path d="M5 12.5l4.5 4.5L19 7" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderWidth: 1.5,
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 13,
    position: 'relative',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  checkBadge: {
    position: 'absolute',
    top: 11,
    right: 11,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
