import { useState, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import { Icon, Info, ChevronDown } from '@/icons';

export function UpgradeHint() {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  
  // Basic animated rotation for chevron
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const toggleExpand = () => {
    const toValue = expanded ? 0 : 1;
    Animated.timing(rotateAnim, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setExpanded(!expanded);
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.hintCard, { backgroundColor: theme.colors.infoSurface }]}
        activeOpacity={0.7}
        onPress={toggleExpand}
      >
        <View style={styles.iconBox}>
          <Icon icon={Info} size={16} color="info" strokeWidth={2.2} />
        </View>
        
        <ThemedText variant="caption" style={{ flex: 1, lineHeight: 16.5, color: theme.colors.textSecondary }}>
          Not sure of the weight? <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>We'll auto-upgrade and notify you</ThemedText> if it exceeds the tier at pickup.
        </ThemedText>
        
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Icon icon={ChevronDown} size={14} color="info" strokeWidth={2.4} />
        </Animated.View>
      </TouchableOpacity>

      {expanded && (
        <View style={[styles.expandBox, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.success }]}>
          <ThemedText variant="caption" style={{ color: theme.colors.success, lineHeight: 17.6 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>How weight checks work: </ThemedText>
            Our delivery partner weighs the parcel at pickup. If it's heavier than the tier you picked, we auto-upgrade to the right tier and notify you. The price difference is charged before pickup. You can decline and cancel free.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
  },
  hintCard: {
    borderRadius: radii.lg,
    paddingVertical: pickAndDropSize.cardPaddingSmall,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  iconBox: {
    marginTop: pickAndDropSize.borderWidthThin,
  },
  expandBox: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: pickAndDropSize.cardPadding,
    borderRadius: radii.lg,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderStyle: 'dashed',
  },
});
