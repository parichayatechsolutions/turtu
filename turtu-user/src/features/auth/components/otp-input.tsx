import { useRef, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { useOtpShakeAnimation } from '@/theme/animations';
import type { OtpInputProps } from '@/features/auth/types';

export function OtpInput({ value, onChange, hasError, isSuccess, shakeRef }: OtpInputProps) {
  const { colors, spacing, radii, typography } = useTheme();
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  const refs = useRef<(TextInput | null)[]>([null, null, null, null]);

  const { shake, animatedStyle } = useOtpShakeAnimation();

  if (shakeRef) shakeRef.current = shake;

  function handleChange(text: string, idx: number) {
    if (text.length > 1) {
      handlePaste(text);
      return;
    }
    const digit = text.replace(/\D/g, '').slice(-1);
    const next = [...value];
    next[idx] = digit;
    onChange(next);
    if (digit && idx < 3) refs.current[idx + 1]?.focus();
  }

  function handleKeyPress(key: string, idx: number) {
    if (key === 'Backspace' && !value[idx] && idx > 0) {
      const next = [...value];
      next[idx - 1] = '';
      onChange(next);
      refs.current[idx - 1]?.focus();
    }
  }

  function handlePaste(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, 4).split('');
    const next = ['', '', '', ''];
    digits.forEach((d, i) => { next[i] = d; });
    onChange(next);
    refs.current[Math.min(digits.length, 3)]?.focus();
  }

  return (
    <Animated.View style={[styles.row, { gap: spacing.md }, animatedStyle]}>
      {value.map((digit, idx) => {
        const filled = digit.length > 0;
        const isFocused = focusedIdx === idx;

        const borderColor = hasError
          ? colors.danger
          : isSuccess
            ? colors.primary
            : isFocused
              ? colors.primary
              : filled
                ? colors.primary
                : colors.border;

        const bg = hasError
          ? colors.dangerSurface
          : isSuccess || filled
            ? colors.successSurface
            : colors.surface;

        const textColor = hasError ? colors.danger : isSuccess ? colors.primary : colors.text;

        const focusShadow = isFocused && !hasError && !isSuccess
          ? {
            shadowColor: colors.primary,
            shadowOpacity: 0.3,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 0 },
            elevation: 4,
          }
          : {};

        return (
          <TextInput
            key={idx}
            ref={(el) => { refs.current[idx] = el; }}
            value={digit}
            onChangeText={(t) => handleChange(t, idx)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, idx)}
            onFocus={() => setFocusedIdx(idx)}
            onBlur={() => setFocusedIdx(null)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
            autoFocus={idx === 0}
            style={[
              styles.cell,
              {
                ...typography.h1,
                borderColor,
                backgroundColor: bg,
                color: textColor,
                borderRadius: radii.card,
                height: spacing['16'],
              },
              focusShadow,
            ]}
          />
        );
      })}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  cell: { flex: 1, borderWidth: 1.5, textAlign: 'center' },
});
