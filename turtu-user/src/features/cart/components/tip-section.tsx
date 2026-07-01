/**
 * TipSection
 *
 * Delivery partner tipping UI:
 *  - Preset chips: No tip / ₹10 / ₹20 / ₹30 / ₹50 / + Custom
 *  - Active chip highlighted in forest green
 *  - Deselecting any chip (tap again, or tap "No tip") clears the tip
 *  - "+ Custom" opens an Alert.prompt on iOS / an inline input on Android & web
 *  - Confirmation message appears when a tip > 0 is active
 */
import { useState, useCallback } from 'react';
import {
  View,
  Pressable,
  TextInput,
  Alert,
  Platform,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart } from '@/icons';
import { useTheme } from '@/theme';

const PRESET_TIPS = [
  { label: 'No tip', value: 0 },
  { label: '₹10', value: 10 },
  { label: '₹20', value: 20 },
  { label: '₹30', value: 30 },
  { label: '₹50', value: 50 },
];

type Props = {
  /** Current active tip in rupees (0 = no tip). */
  activeTipRupees: number;
  onTipChange: (rupees: number) => void;
};

export function TipSection({ activeTipRupees, onTipChange }: Props) {
  const theme = useTheme();
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInputValue, setCustomInputValue] = useState('');

  const handlePresetPress = useCallback(
    (value: number) => {
      // Tapping the same chip deselects it
      if (activeTipRupees === value) {
        onTipChange(0);
      } else {
        onTipChange(value);
        setShowCustomInput(false);
      }
    },
    [activeTipRupees, onTipChange],
  );

  const handleCustomPress = useCallback(() => {
    if (Platform.OS === 'ios') {
      Alert.prompt(
        'Custom Tip',
        'Enter an amount (₹)',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Add Tip',
            onPress: (text: string | undefined) => {
              const amount = parseInt(text ?? '0', 10);
              if (!isNaN(amount) && amount > 0) onTipChange(amount);
            },
          },
        ],
        'plain-text',
        '',
        'number-pad',
      );
    } else {
      // Android / web: inline input
      setShowCustomInput((v) => !v);
    }
  }, [onTipChange]);

  const handleCustomSubmit = useCallback(() => {
    const amount = parseInt(customInputValue, 10);
    if (!isNaN(amount) && amount > 0) {
      onTipChange(amount);
    }
    setShowCustomInput(false);
    setCustomInputValue('');
  }, [customInputValue, onTipChange]);

  const isCustomActive =
    activeTipRupees > 0 &&
    !PRESET_TIPS.some((p) => p.value === activeTipRupees);

  return (
    <View style={{ gap: theme.spacing.sm }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {PRESET_TIPS.map((tip) => {
          const isActive = activeTipRupees === tip.value;
          return (
            <Pressable
              key={tip.label}
              onPress={() => handlePresetPress(tip.value)}
              style={({ pressed }) => [
                styles.chip,
                {
                  borderColor: isActive ? theme.colors.primary : theme.colors.border,
                  backgroundColor: isActive
                    ? theme.colors.successSurface
                    : theme.colors.surface,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              accessibilityLabel={`${tip.label} tip${isActive ? ', selected' : ''}`}
              accessibilityState={{ selected: isActive }}
            >
              <ThemedText
                variant="bodyStrong"
                style={{
                  color: isActive ? theme.palette.pine : theme.colors.text,
                }}
              >
                {tip.label}
              </ThemedText>
            </Pressable>
          );
        })}

        <Pressable
          onPress={handleCustomPress}
          style={({ pressed }) => [
            styles.chip,
            {
              borderColor: isCustomActive ? theme.colors.primary : theme.colors.border,
              backgroundColor: isCustomActive
                ? theme.colors.successSurface
                : theme.colors.surface,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          accessibilityLabel="Enter a custom tip amount"
        >
          <ThemedText
            variant="bodyStrong"
            style={{
              color: isCustomActive ? theme.palette.pine : theme.colors.text,
            }}
          >
            {isCustomActive ? `₹${activeTipRupees}` : '+ Custom'}
          </ThemedText>
        </Pressable>
      </ScrollView>

      {showCustomInput ? (
        <View
          style={[
            styles.customInputRow,
            {
              borderColor: theme.colors.border,
              borderRadius: theme.radii.md,
              backgroundColor: theme.colors.background,
            },
          ]}
        >
          <ThemedText variant="body" color="textMuted">
            ₹
          </ThemedText>
          <TextInput
            value={customInputValue}
            onChangeText={setCustomInputValue}
            placeholder="Enter amount"
            placeholderTextColor={theme.colors.textMuted}
            keyboardType="number-pad"
            returnKeyType="done"
            onSubmitEditing={handleCustomSubmit}
            autoFocus
            style={[
              styles.customInput,
              { color: theme.colors.text, ...theme.typography.body },
            ]}
            accessibilityLabel="Custom tip amount"
          />
          <Pressable
            onPress={handleCustomSubmit}
            style={[
              styles.customSubmitBtn,
              { backgroundColor: theme.colors.primary, borderRadius: theme.radii.sm },
            ]}
          >
            <ThemedText variant="caption" style={{ color: '#fff', fontWeight: '700' }}>
              ADD
            </ThemedText>
          </Pressable>
        </View>
      ) : null}

      {activeTipRupees > 0 ? (
        <View
          style={[
            styles.thanksRow,
            {
              backgroundColor: theme.colors.successSurface,
              borderRadius: theme.radii.md,
            },
          ]}
        >
          <Icon icon={Heart} size="sm" color={theme.colors.primary} />
          <ThemedText variant="caption" style={{ color: theme.palette.pine, lineHeight: 18, flex: 1 }}>
            Thanks for tipping! Your delivery partner will appreciate it.
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    gap: 8,
    paddingBottom: 2,
  },
  chip: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minWidth: 60,
    alignItems: 'center',
    flexShrink: 0,
  },
  customInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  customInput: {
    flex: 1,
    height: 32,
  },
  customSubmitBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexShrink: 0,
  },
  thanksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
  },
});
