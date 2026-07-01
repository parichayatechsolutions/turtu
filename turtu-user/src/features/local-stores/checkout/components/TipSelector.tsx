import { useState } from 'react';
import { View, Pressable, StyleSheet, TextInput, Keyboard, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Info, Check } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useToast } from '@/components/ui/toast';

type TipSelectorProps = {
  selectedTip: number;
  onSelectTip: (tip: number) => void;
  totalStores: number;
  containerStyle?: any;
  cardStyle?: any;
};

const TIP_OPTIONS = [0, 20, 40, 60];

export function TipSelector({ selectedTip, onSelectTip, totalStores, containerStyle, cardStyle }: TipSelectorProps) {
  const theme = useTheme();
  const toast = useToast();
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customVal, setCustomVal] = useState('');
  const [addState, setAddState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleCustomChange = (val: string) => {
    // Only allow numbers
    const num = val.replace(/[^0-9]/g, '');
    setCustomVal(num);
  };

  const handleCustomAdd = () => {
    Keyboard.dismiss();
    const val = parseInt(customVal, 10);
    
    if (!customVal || isNaN(val)) {
      onSelectTip(0);
      setIsCustomMode(false);
      return;
    }

    setAddState('loading');
    setTimeout(() => {
      setAddState('success');
      setTimeout(() => {
        onSelectTip(val);
        toast.show('Tip was successfully added', 'success');
        setAddState('idle');
        setIsCustomMode(false);
      }, 800);
    }, 600);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.sectionTitle}>
        <ThemedText style={[styles.sectionTitleText, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          Tip your <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, color: theme.palette.forest }}>delivery partners</ThemedText>
        </ThemedText>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }, cardStyle]}>
        <View style={styles.tipRow}>
          {TIP_OPTIONS.map((tip) => {
            const isSelected = selectedTip === tip && !isCustomMode;
            return (
              <Pressable
                key={tip}
                onPress={() => {
                  onSelectTip(tip);
                  setIsCustomMode(false);
                }}
                style={({ pressed }) => [
                  styles.tipPill,
                  { borderColor: theme.colors.border, backgroundColor: theme.colors.background },
                  isSelected && { backgroundColor: theme.colors.text, borderColor: theme.colors.text },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <ThemedText style={[
                  styles.tipPillText,
                  { color: isSelected ? theme.colors.background : theme.colors.text }
                ]}>
                  {tip === 0 ? 'No tip' : `₹${tip}`}
                </ThemedText>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => { 
              setIsCustomMode(true);
              if (!customVal && selectedTip > 0 && !TIP_OPTIONS.includes(selectedTip)) {
                setCustomVal(selectedTip.toString());
              }
            }}
            style={({ pressed }) => {
              const isCustomSelected = !isCustomMode && selectedTip > 0 && !TIP_OPTIONS.includes(selectedTip);
              const isActive = isCustomMode || isCustomSelected;
              return [
                styles.tipPill,
                { borderColor: theme.colors.border, backgroundColor: theme.colors.background },
                isActive && { backgroundColor: theme.colors.text, borderColor: theme.colors.text },
                pressed && { opacity: 0.8 },
              ];
            }}
          >
            {() => {
              const isCustomSelected = !isCustomMode && selectedTip > 0 && !TIP_OPTIONS.includes(selectedTip);
              const isActive = isCustomMode || isCustomSelected;
              return (
                <ThemedText style={[styles.tipPillText, { color: isActive ? theme.colors.background : theme.colors.textSecondary }]}>
                  {isCustomSelected ? `₹${selectedTip}` : 'Custom'}
                </ThemedText>
              );
            }}
          </Pressable>
        </View>

        {isCustomMode && (
          <View style={[styles.customInputWrap, { borderColor: theme.colors.border, backgroundColor: theme.colors.background }]}>
            <ThemedText style={{ fontSize: 16, fontWeight: '700', color: theme.colors.text, marginRight: 2 }}>₹</ThemedText>
            <TextInput
              style={[styles.customInput, { color: theme.colors.text }]}
              value={customVal}
              onChangeText={handleCustomChange}
              keyboardType="number-pad"
              placeholder="Enter amount"
              placeholderTextColor={theme.colors.textSecondary}
              autoFocus
              maxLength={4}
            />
            <Pressable
              onPress={addState === 'idle' ? handleCustomAdd : undefined}
              style={({ pressed }) => [
                styles.customAddBtn,
                { backgroundColor: theme.colors.text },
                addState === 'success' && { backgroundColor: theme.palette.forest },
                pressed && { opacity: 0.8 },
              ]}
            >
              {addState === 'idle' && (
                <ThemedText style={{ color: theme.colors.background, fontWeight: '700', fontSize: 12 }}>Add</ThemedText>
              )}
              {addState === 'loading' && (
                <ActivityIndicator size="small" color={theme.colors.background} style={{ paddingHorizontal: 4 }} />
              )}
              {addState === 'success' && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 2 }}>
                  <Icon icon={Check} size={14} color={theme.colors.background} strokeWidth={3} />
                  <ThemedText style={{ color: theme.colors.background, fontWeight: '700', fontSize: 12 }}>Done</ThemedText>
                </View>
              )}
            </Pressable>
          </View>
        )}
        <View style={[styles.tipExplainer, { backgroundColor: theme.colors.background }]}>
          <Icon icon={Info} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} style={styles.explainerIcon} />
          <ThemedText style={{ fontSize: 10.5, color: theme.colors.textSecondary, flex: 1, lineHeight: 15 }}>
            <ThemedText style={{ fontWeight: '700', color: theme.colors.text }}>This tip × {totalStores} partners</ThemedText> — applied to each delivery separately. Tip goes 100% to your partner.
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.cardLg,
    padding: spacing.md,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  tipPill: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: radii.md,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipPillText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  tipExplainer: {
    padding: 9,
    paddingHorizontal: 12,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  explainerIcon: {
    marginTop: 1,
  },
  customInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: radii.md,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 10,
  },
  customInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    padding: 0,
  },
  customAddBtn: {
    paddingHorizontal: 16,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radii.sm,
  },
});
