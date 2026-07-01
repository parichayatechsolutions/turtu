import { Modal, Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type LocationOption = {
  text: string;
  onPress: () => void;
};

type LocationPickerModalProps = {
  visible: boolean;
  onClose: () => void;
  options: LocationOption[];
};

export function LocationPickerModal({ visible, onClose, options }: LocationPickerModalProps) {
  const theme = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: theme.spacing.xl,
        }}
        onPress={onClose}
      >
        <Pressable
          onPress={() => { /* absorb taps so they don't reach the backdrop */ }}
          style={{
            width: '100%',
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.sheet,
            paddingTop: theme.spacing.xl,
            paddingBottom: theme.spacing.sm,
            overflow: 'hidden',
            ...theme.shadows.lg,
          }}
        >
          <ThemedText
            variant="bodyStrong"
            style={{
              fontSize: 17,
              fontWeight: '700',
              color: theme.colors.text,
              paddingHorizontal: theme.spacing.xl,
              marginBottom: theme.spacing.xs,
            }}
          >
            Select Location
          </ThemedText>

          <ThemedText
            variant="body"
            style={{
              fontSize: 13,
              color: theme.colors.textSecondary,
              paddingHorizontal: theme.spacing.xl,
              marginBottom: theme.spacing.md,
              lineHeight: 18,
            }}
          >
            Choose a location to simulate the dashboard scenarios:
          </ThemedText>

          <View style={{ height: 1, backgroundColor: theme.colors.border }} />

          {options.map((option, index) => (
            <View key={index}>
              <Pressable
                onPress={() => {
                  onClose();
                  option.onPress();
                }}
                style={({ pressed }) => ({
                  paddingVertical: theme.spacing.md + 2,
                  paddingHorizontal: theme.spacing.xl,
                  backgroundColor: pressed ? theme.colors.surfaceMuted : 'transparent',
                })}
              >
                <ThemedText
                  variant="body"
                  style={{
                    fontSize: 15,
                    color: theme.colors.text,
                    textAlign: 'center',
                  }}
                >
                  {option.text}
                </ThemedText>
              </Pressable>
              <View style={{ height: 1, backgroundColor: theme.colors.border }} />
            </View>
          ))}

          <Pressable
            onPress={onClose}
            style={({ pressed }) => ({
              paddingVertical: theme.spacing.md + 2,
              paddingHorizontal: theme.spacing.xl,
              backgroundColor: pressed ? theme.colors.surfaceMuted : 'transparent',
            })}
          >
            <ThemedText
              variant="bodyStrong"
              style={{
                fontSize: 15,
                color: theme.colors.textSecondary,
                textAlign: 'center',
              }}
            >
              Cancel
            </ThemedText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}