import React, { useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Text } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Edit3 } from '@/icons';

type Props = {
  initialMessage: string;
  onClose: () => void;
  onSave: (msg: string) => void;
};

export function CakeMessageModal({ initialMessage, onClose, onSave }: Props) {
  const theme = useTheme();
  const [message, setMessage] = useState(initialMessage);

  return (
    <Modal transparent animationType="fade" visible onRequestClose={onClose}>
      <KeyboardAvoidingView 
        style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={[styles.modal, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
          <View style={[styles.iconWrap, { backgroundColor: theme.colors.bgCookies }]}>
            <Icon icon={Edit3} size="md" color="text" />
          </View>
          
          <ThemedText variant="h2" style={styles.title}>Message on cake</ThemedText>
          <ThemedText style={[styles.subText, { color: theme.colors.textSecondary }]}>
            We'll write this on top of the cake in icing. Up to <Text style={{ fontWeight: '700', color: theme.colors.text }}>30 characters</Text>.
          </ThemedText>

          <TextInput
            style={[
              styles.input, 
              { 
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
                color: theme.colors.text
              }
            ]}
            placeholder="e.g. Happy Birthday Mom 🎉"
            placeholderTextColor={theme.colors.textMuted}
            maxLength={30}
            multiline
            value={message}
            onChangeText={setMessage}
            autoFocus
          />
          <ThemedText variant="caption" color="textSecondary" style={styles.counter}>
            <ThemedText variant="caption" style={{ fontWeight: '700' }}>{message.length}</ThemedText> / 30 characters
          </ThemedText>

          <Row gap="sm" style={styles.actions}>
            <TouchableOpacity 
              style={[styles.btn, { backgroundColor: theme.colors.background }]} 
              activeOpacity={0.8}
              onPress={onClose}
            >
              <ThemedText variant="bodyStrong" style={styles.btnText}>Cancel</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.btn, { backgroundColor: theme.colors.text }]} 
              activeOpacity={0.8}
              onPress={() => onSave(message.trim())}
            >
              <ThemedText variant="bodyStrong" color="textOnDark" style={styles.btnText}>Add message</ThemedText>
            </TouchableOpacity>
          </Row>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.30,
    shadowRadius: 50,
    elevation: 24,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  subText: {
    fontSize: 11.5,
    lineHeight: 17,
    marginBottom: 14,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: 13,
    fontFamily: 'DM Sans',
    height: 76,
    textAlignVertical: 'top',
  },
  counter: {
    textAlign: 'right',
    marginTop: 4,
  },
  actions: {
    marginTop: 14,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    fontSize: 12,
  },
});
