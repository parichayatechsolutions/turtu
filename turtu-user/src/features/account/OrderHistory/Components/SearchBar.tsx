import { useState, useCallback, useRef, useEffect } from 'react';
import { TextInput, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { Icon, Search, X } from '@/icons';

type SearchBarProps = {
  value: string;
  onChange: (text: string) => void;
  matchCount: number;
};

export function SearchBar({ value, onChange, matchCount }: SearchBarProps) {
  const theme = useTheme();
  const [localText, setLocalText] = useState(value);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = useCallback(
    (text: string) => {
      setLocalText(text);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onChange(text);
      }, 300);
    },
    [onChange],
  );

  const handleClear = useCallback(() => {
    setLocalText('');
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onChange('');
  }, [onChange]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    setLocalText(value);
  }, [value]);

  const hasText = localText.length > 0;

  return (
    <View
      style={{
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.md,
        paddingBottom: 0,
        backgroundColor: theme.colors.surface,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.colors.surfaceMuted,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          borderRadius: theme.radii.card,
          paddingHorizontal: theme.spacing.md,
          height: 42,
          gap: theme.spacing.sm,
        }}
      >
        <Icon icon={Search} color="textMuted" size="sm" />
        <TextInput
          value={localText}
          onChangeText={handleChange}
          placeholder="Search orders, restaurants, items..."
          placeholderTextColor={theme.colors.textMuted}
          style={{
            flex: 1,
            fontFamily: theme.fontFamilies.body,
            fontSize: 13,
            color: theme.colors.text,
            fontWeight: '600',
            padding: 0,
          }}
        />
        {hasText && (
          <Pressable onPress={handleClear} hitSlop={8}>
            <Icon icon={X} color="textMuted" size="xs" />
          </Pressable>
        )}
      </View>
    </View>
  );
}
