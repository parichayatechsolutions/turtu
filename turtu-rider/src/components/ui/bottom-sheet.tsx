import { Modal, Pressable, StyleSheet, View, KeyboardAvoidingView, Platform, ScrollView, Keyboard } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme, radii } from '@/theme';

export type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function BottomSheet({
  visible,
  onClose,
  title,
  children,
  footer,
}: BottomSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [kbHeight, setKbHeight] = useState(0);

  useEffect(() => {
    if (Platform.OS === 'ios') return;
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => setKbHeight(e.endCoordinates.height));
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setKbHeight(0));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade" // We handle the slide in the sheet wrapper for better scrim control, but default modal slide is fine for now
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <BlurView tint="dark" intensity={80} style={StyleSheet.absoluteFill} />
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.radii.sheet,
              borderTopRightRadius: theme.radii.sheet,
              paddingBottom: kbHeight > 0 ? kbHeight + 60 : Math.max(insets.bottom, theme.spacing.xxl),
              ...theme.shadows.sheet,
            },
          ]}
        >
          <View
            style={[
              styles.handle,
              { backgroundColor: theme.colors.border, marginTop: theme.spacing.md },
            ]}
          />
          <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.lg, flexShrink: 1 }}>
            {title && (
              <Row align="center" justify="space-between" style={{ marginBottom: theme.spacing.md }}>
                <ThemedText variant="h2">{title}</ThemedText>
                <Pressable
                  onPress={onClose}
                  style={[
                    styles.closeBtn,
                    { backgroundColor: theme.colors.surfaceMuted },
                  ]}
                >
                  <Icon icon={X} color="textSecondary" size="sm" />
                </Pressable>
              </Row>
            )}
            <ScrollView showsVerticalScrollIndicator={false} style={{ flexShrink: 1 }} contentContainerStyle={{ paddingBottom: theme.spacing.md }}>
              {children}
            </ScrollView>
            {footer && <View style={{ marginTop: theme.spacing.sm }}>{footer}</View>}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '90%',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: radii.xxs,
    alignSelf: 'center',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
