import { Modal, TouchableOpacity, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme } from '@/theme';
import type { RadiusOption } from '../../types';

type RadiusSheetProps = {
  visible: boolean;
  activeRadius: number;
  options: RadiusOption[];
  onClose: () => void;
  onSelect: (value: number) => void;
};

export function RadiusSheet({ visible, activeRadius, options, onClose, onSelect }: RadiusSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.flex1} activeOpacity={1} onPress={onClose} />
        <SafeAreaView edges={['bottom']} style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />
          
          <Row align="center" justify="space-between" style={styles.header}>
            <ThemedText variant="h3">Search radius</ThemedText>
            <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
              <Icon icon={X} size="sm" color="textSecondary" />
            </TouchableOpacity>
          </Row>

          <Stack gap="sm" style={styles.optionsList}>
            {options.map((opt) => {
              const isSelected = opt.value === activeRadius;
              return (
                <TouchableOpacity
                  key={opt.value}
                  activeOpacity={0.7}
                  onPress={() => onSelect(opt.value)}
                  style={[
                    styles.optionRow,
                    { borderColor: isSelected ? theme.colors.primary : theme.colors.border },
                    isSelected && { backgroundColor: theme.colors.successSurface }
                  ]}
                >
                  <Row align="center" justify="flex-start" gap="md">
                    <View style={[
                      styles.radio,
                      { borderColor: isSelected ? theme.colors.primary : theme.colors.border },
                      isSelected && { backgroundColor: theme.colors.primary }
                    ]}>
                      {isSelected && <View style={[styles.radioInner, { backgroundColor: theme.colors.surface }]} />}
                    </View>
                    <Stack gap="xs" style={{ flex: 1 }}>
                      <ThemedText variant="bodyStrong" color={isSelected ? 'primary' : 'text'}>
                        {opt.title}
                      </ThemedText>
                      <ThemedText variant="caption" color="textSecondary">
                        {opt.subText}
                      </ThemedText>
                    </Stack>
                  </Row>
                </TouchableOpacity>
              );
            })}
          </Stack>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    justifyContent: 'flex-end',
  },
  flex1: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 32,
    maxHeight: '70%',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionsList: {
    paddingHorizontal: 20,
  },
  optionRow: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 16,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
