import { View, StyleSheet, Pressable, TextInput, ActivityIndicator } from 'react-native';
import { useTheme, spacing, radii, hairline, hairline1, hairline2, shadows, typography } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon, Minus, Plus, ShoppingCart, AlertCircle, Edit3, Check } from '@/icons';

type SpiceSelectorProps = {
  levels: string[];
  selected: string;
  onSelect: (level: string) => void;
};

export function SpiceLevelSelector({ levels, selected, onSelect }: SpiceSelectorProps) {
  const theme = useTheme();
  return (
    <View style={[styles.spiceRow, { backgroundColor: theme.colors.background }]}>
      {levels.map((level) => {
        const active = level === selected;
        return (
          <Pressable
            key={level}
            onPress={() => onSelect(level)}
            style={[
              styles.spicePill,
              active && [styles.spicePillActive, { backgroundColor: theme.colors.surface }],
            ]}
          >
            <ThemedText
              variant="smallStrong"
              style={{ color: active ? theme.colors.text : theme.colors.textSecondary, textAlign: 'center' }}
            >
              {level}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

type InstructionsFieldProps = {
  value: string;
  onChange: (text: string) => void;
};

export function InstructionsField({ value, onChange }: InstructionsFieldProps) {
  const theme = useTheme();
  const [open, setOpen] = require('react').useState(false);

  const counterColor =
    value.length >= 100
      ? theme.colors.danger
      : value.length >= 80
        ? theme.colors.warning
        : theme.colors.textSecondary;

  return (
    <View style={[styles.section, { marginBottom: 0 }]}>
      {!open ? (
        <Pressable
          onPress={() => setOpen(true)}
          style={[
            styles.instructionsToggle,
            {
              backgroundColor: value.length > 0 ? theme.colors.successSurface : theme.colors.background,
              borderColor: value.length > 0 ? theme.colors.successBorder : theme.colors.border,
            },
          ]}
        >
          <Icon icon={Edit3} size="sm" color={value.length > 0 ? "success" : "steel"} />
          <ThemedText
            variant="small"
            style={{ flex: 1, color: value.length > 0 ? theme.palette.pine : theme.colors.textSecondary }}
            numberOfLines={1}
          >
            {value.length > 0 ? value : 'Add cooking instructions (optional)'}
          </ThemedText>
          <Icon icon={value.length > 0 ? Edit3 : Plus} size="sm" color={value.length > 0 ? "success" : "steel"} />
        </Pressable>
      ) : (
        <View
          style={[
            styles.instructionsBox,
            { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
          ]}
        >
          <TextInput
            value={value}
            onChangeText={(t) => onChange(t.slice(0, 100))}
            placeholder="e.g. Less spicy, no onion, extra crispy..."
            placeholderTextColor={theme.colors.textMuted}
            multiline
            maxLength={100}
            autoFocus
            style={[
              styles.instructionsInput,
              { color: theme.colors.text },
              { outlineStyle: 'none' } as any,
            ]}
          />
          <ThemedText
            variant="caption"
            style={{ color: counterColor, textAlign: 'right', marginTop: spacing.xs }}
          >
            {value.length} / 100
          </ThemedText>
        </View>
      )}
    </View>
  );
}

type ActionBarProps = {
  isReady: boolean;
  qty: number;
  total: number;
  onDecQty: () => void;
  onIncQty: () => void;
  onAdd: () => void;
  addState?: 'idle' | 'loading' | 'success';
  mode?: 'add' | 'edit';
};

export function CustomisationActionBar({
  isReady,
  qty,
  total,
  onDecQty,
  onIncQty,
  onAdd,
  addState = 'idle',
  mode = 'add',
}: ActionBarProps) {
  const theme = useTheme();

  return (
    <View style={[styles.actionBar, { borderTopColor: theme.colors.border }]}>
      {!isReady && (
        <Row align="center" gap="xs" style={styles.disabledHint}>
          <Icon icon={AlertCircle} size={spacing.md + 1} color="danger" />
          <ThemedText variant="caption" style={{ color: theme.colors.danger }}>
            Choose a portion to continue
          </ThemedText>
        </Row>
      )}

      <Row gap="sm" align="center">
        <View
          style={[
            styles.stepper,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.background },
          ]}
        >
          <Pressable onPress={onDecQty} disabled={qty <= 1} style={styles.stepBtn} hitSlop={spacing.sm}>
            <Icon icon={Minus} size="sm" color={qty <= 1 ? 'textMuted' : 'text'} />
          </Pressable>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ThemedText variant="bodyStrong">{qty}</ThemedText>
          </View>
          <Pressable onPress={onIncQty} disabled={qty >= 10} style={styles.stepBtn} hitSlop={spacing.sm}>
            <Icon icon={Plus} size="sm" color={qty >= 10 ? 'textMuted' : 'text'} />
          </Pressable>
        </View>

        <Pressable
          onPress={onAdd}
          disabled={!isReady || addState !== 'idle'}
          style={({ pressed }) => {
            let bgColor = isReady ? theme.colors.secondary : theme.colors.border;
            if (addState === 'success') bgColor = theme.colors.success;
            return [
              styles.addBtn,
              {
                backgroundColor: bgColor,
                opacity: pressed && isReady && addState === 'idle' ? 0.9 : 1,
                transform: [{ scale: pressed && isReady && addState === 'idle' ? 0.98 : 1 }],
              },
            ];
          }}
        >
          <Row align="center" gap="sm">
            {addState === 'idle' && (
              <>
                <Icon
                  icon={mode === 'edit' ? Edit3 : ShoppingCart}
                  size="sm"
                  color={isReady ? 'textOnDark' : 'textSecondary'}
                />
                <ThemedText
                  variant="smallStrong"
                  style={{
                    color: isReady ? theme.colors.textOnDark : theme.colors.textSecondary,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                  }}
                >
                  {mode === 'edit' ? 'Update Cart' : `Add ${qty > 1 ? `${qty} ` : ''}to Cart`}
                </ThemedText>
              </>
            )}
            {addState === 'loading' && (
              <>
                <ActivityIndicator size="small" color={theme.colors.textOnDark} />
                <ThemedText
                  variant="smallStrong"
                  style={{
                    color: theme.colors.textOnDark,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                  }}
                >
                  {mode === 'edit' ? 'Updating...' : 'Adding...'}
                </ThemedText>
              </>
            )}
            {addState === 'success' && (
              <>
                <Icon icon={Check} size="sm" color="textOnDark" />
                <ThemedText
                  variant="smallStrong"
                  style={{
                    color: theme.colors.textOnDark,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                  }}
                >
                  {mode === 'edit' ? 'Updated' : 'Added to Cart'}
                </ThemedText>
              </>
            )}
          </Row>
          {addState === 'idle' && (
            <ThemedText
              variant="bodyStrong"
              style={{ color: isReady ? theme.colors.textOnDark : theme.colors.textSecondary }}
            >
              ₹{total}
            </ThemedText>
          )}
        </Pressable>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  spiceRow: {
    flexDirection: 'row', borderRadius: radii.card,
    padding: spacing.xs, gap: spacing.xs,
  },
  spicePill: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingVertical: spacing.sm, borderRadius: radii.md,
  },
  spicePillActive: { ...shadows.card },
  instructionsToggle: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    padding: spacing.md, borderRadius: radii.card, borderWidth: hairline1,
    borderStyle: 'dashed',
  },
  instructionsBox: {
    padding: spacing.md, borderRadius: radii.card, borderWidth: hairline2,
  },
  instructionsInput: {
    fontSize: typography.small.fontSize as number,
    height: spacing['14'], textAlignVertical: 'top',
  },
  actionBar: {
    paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xs,
    borderTopWidth: hairline1, flexShrink: 0,
  },
  disabledHint: { justifyContent: 'center', marginBottom: spacing.sm },
  stepper: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: hairline2, borderRadius: radii.card,
    height: spacing['13'], width: 116, overflow: 'hidden',
  },
  stepBtn: {
    width: spacing['10'], height: '100%',
    alignItems: 'center', justifyContent: 'center',
  },
  addBtn: {
    flex: 1, height: spacing['13'], borderRadius: radii.cardLg,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    ...shadows.lg,
  },
});
