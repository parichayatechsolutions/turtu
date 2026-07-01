import React from 'react';
import { View, StyleSheet, Pressable, Modal, TouchableWithoutFeedback } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Copy, MessageSquare, MessageCircle, Send } from '@/icons';
import * as Clipboard from 'expo-clipboard';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function ShareSheetModal({ visible, onClose }: Props) {
  const theme = useTheme();

  const handleCopy = async () => {
    await Clipboard.setStringAsync('https://turtu.com/track/LBM4XK29P');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
              <View style={styles.handle} />
              <ThemedText variant="h3" style={{ textAlign: 'center', marginBottom: 4 }}>Share with family</ThemedText>
              <ThemedText style={styles.sub}>All store deliveries · One tracking link</ThemedText>
              
              <View style={styles.optionsGrid}>
                <Pressable onPress={onClose} style={({ pressed }) => [styles.optionBtn, { opacity: pressed ? 0.7 : 1 }]}>
                  <View style={[styles.iconBox, { backgroundColor: '#25D366' }]}>
                    <Icon icon={MessageCircle} size={24} color="background" fill="transparent" />
                  </View>
                  <ThemedText variant="smallStrong">WhatsApp</ThemedText>
                </Pressable>
                
                <Pressable onPress={onClose} style={({ pressed }) => [styles.optionBtn, { opacity: pressed ? 0.7 : 1 }]}>
                  <View style={[styles.iconBox, { backgroundColor: '#0088CC' }]}>
                    <Icon icon={Send} size={22} color="background" fill="background" />
                  </View>
                  <ThemedText variant="smallStrong">Telegram</ThemedText>
                </Pressable>
                
                <Pressable onPress={onClose} style={({ pressed }) => [styles.optionBtn, { opacity: pressed ? 0.7 : 1 }]}>
                  <View style={[styles.iconBox, { backgroundColor: '#3F6177' }]}>
                    <Icon icon={MessageSquare} size={22} color="background" />
                  </View>
                  <ThemedText variant="smallStrong">SMS</ThemedText>
                </Pressable>
                
                <Pressable onPress={handleCopy} style={({ pressed }) => [styles.optionBtn, { opacity: pressed ? 0.7 : 1 }]}>
                  <View style={[styles.iconBox, { backgroundColor: '#001524' }]}>
                    <Icon icon={Copy} size={22} color={theme.colors.warning} />
                  </View>
                  <ThemedText variant="smallStrong">Copy link</ThemedText>
                </Pressable>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
    elevation: 24,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
  },
  handle: {
    width: 36, height: 4,
    backgroundColor: '#E1E4EC',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  sub: {
    fontSize: 11,
    color: '#5C8198',
    textAlign: 'center',
    marginBottom: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  optionBtn: {
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 50, height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
});
