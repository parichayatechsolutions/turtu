import React from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

interface NoteInputProps {
  rating: number;
  note: string;
  onChangeNote: (text: string) => void;
}

export function NoteInput({ rating, note, onChangeNote }: NoteInputProps) {
  const theme = useTheme();

  if (rating === 0) return null;

  return (
    <View style={styles.container}>
      <ThemedText variant="smallStrong" style={{ color: theme.colors.text, marginBottom: 8 }}>
        Add a note (optional)
      </ThemedText>

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <TextInput
          multiline
          maxLength={200}
          value={note}
          onChangeText={onChangeNote}
          placeholder="Anything else you'd like the Turtu team to know?"
          placeholderTextColor={theme.colors.textPlaceholder}
          style={[styles.input, { color: theme.colors.text }]}
        />
      </View>

      <ThemedText variant="caption" style={styles.counter}>
        {note.length} / 200
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  inputBox: {
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 12,
    minHeight: 84,
  },
  input: {
    fontSize: 14,
    lineHeight: 20,
    textAlignVertical: 'top',
    padding: 0,
  },
  counter: {
    textAlign: 'right',
    marginTop: 5,
    color: '#5C8198',
    fontSize: 11,
  },
});
