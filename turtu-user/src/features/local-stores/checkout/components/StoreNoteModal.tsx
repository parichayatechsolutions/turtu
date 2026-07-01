import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Image } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';

type StoreNoteModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (note: string) => void;
  initialNote: string;
  storeGroup: StoreGroup | null;
};

const SUGGESTIONS = [
  'Please add candles',
  'Box separately',
  'Ring before delivery',
  'No plastic cutlery',
];

export function StoreNoteModal({ visible, onClose, onSave, initialNote, storeGroup }: StoreNoteModalProps) {
  const theme = useTheme();
  const [text, setText] = useState('');

  useEffect(() => {
    if (visible) {
      setText(initialNote || '');
    }
  }, [visible, initialNote]);

  if (!storeGroup) return null;

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <KeyboardAvoidingView 
        style={styles.overlay} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.overlayInner}>
            <View style={styles.modal}>
              
              <Row align="center" gap="md" style={styles.header}>
                <View style={[styles.storeIcon, { backgroundColor: '#E2C7A8' }]}>
                  {storeGroup.logoImage ? (
                    <Image source={storeGroup.logoImage} style={styles.logoImg} />
                  ) : (
                    <ThemedText style={{ fontSize: 20 }}>{storeGroup.emoji}</ThemedText>
                  )}
                </View>
                <View style={styles.headerText}>
                  <ThemedText variant="microStrong" color="textSecondary" style={{ letterSpacing: 0.8, marginBottom: 2 }}>
                    DELIVERY NOTE FOR
                  </ThemedText>
                  <ThemedText style={[styles.storeName, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
                    {storeGroup.name}
                  </ThemedText>
                </View>
              </Row>

              <ThemedText style={styles.desc}>
                This note goes to the store. Use it for special instructions, packaging requests, or messages.
              </ThemedText>

              <TextInput
                style={[
                  styles.input, 
                  { 
                    color: theme.colors.text, 
                    borderColor: theme.palette.forest,
                    backgroundColor: theme.colors.background 
                  }
                ]}
                placeholder="Type your note here..."
                placeholderTextColor={theme.colors.textSecondary}
                value={text}
                onChangeText={setText}
                multiline
                maxLength={120}
              />
              
              <ThemedText style={styles.charCount}>
                {text.length} / 120 characters
              </ThemedText>

              <View style={styles.suggestionsWrap}>
                {SUGGESTIONS.map((sug) => (
                  <TouchableOpacity
                    key={sug}
                    activeOpacity={0.7}
                    style={[styles.chip, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}
                    onPress={() => {
                      if (!text.includes(sug)) {
                        setText((prev) => (prev ? `${prev} · ${sug}` : sug).substring(0, 120));
                      }
                    }}
                  >
                    <ThemedText style={[styles.chipText, { color: theme.colors.text }]}>{sug}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>

              <Row gap="sm" style={styles.actions}>
                <TouchableOpacity 
                  style={[styles.btn, { backgroundColor: theme.colors.background }]} 
                  activeOpacity={0.8}
                  onPress={onClose}
                >
                  <ThemedText variant="bodyStrong" style={[styles.btnText, { color: theme.colors.text }]}>CANCEL</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.btn, { backgroundColor: theme.colors.text }]} 
                  activeOpacity={0.8}
                  onPress={() => onSave(text)}
                >
                  <ThemedText variant="bodyStrong" style={[styles.btnText, { color: theme.colors.background }]}>SAVE NOTE</ThemedText>
                </TouchableOpacity>
              </Row>

            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
  },
  overlayInner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.30,
    shadowRadius: 50,
    elevation: 24,
  },
  header: {
    marginBottom: 16,
  },
  storeIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerText: {
    flex: 1,
  },
  storeName: {
    fontSize: 20,
  },
  desc: {
    fontSize: 13,
    color: '#5C8198',
    lineHeight: 18,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 14,
  },
  charCount: {
    fontSize: 10,
    color: '#5C8198',
    textAlign: 'right',
    marginTop: 6,
    fontWeight: '500',
  },
  suggestionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
    marginBottom: 24,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
  },
  btn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 13,
    letterSpacing: 0.5,
  },
});
