import { useState } from 'react';
import { Modal, StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { Card, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, X } from '@/icons';

interface RatingModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (rating: number) => void;
  orderId?: string;
}

export function RatingModal({
  visible,
  onClose,
  onSubmit,
  orderId = '',
}: RatingModalProps) {
  const theme = useTheme();
  const [hoverRating, setHoverRating] = useState(0);

  const handleRatingPress = (rating: number) => {
    onSubmit(rating);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={{ width: '90%', maxWidth: 340 }} onPress={(e) => e.stopPropagation()}>
          <Card padding="xl" style={styles.card}>
            {/* Close button */}
            <Pressable style={styles.closeBtn} onPress={onClose}>
              <Icon icon={X} size="sm" color="textSecondary" />
            </Pressable>

            <Stack gap="md" align="center" style={styles.content}>
              {/* Star header illustration */}
              <View style={[styles.headerIcon, { backgroundColor: theme.colors.successSurface }]}>
                <Icon icon={Star} size="lg" color="success" />
              </View>

              <Stack gap="xs" align="center">
                <ThemedText variant="h3" style={{ textAlign: 'center' }}>
                  Rate your order
                </ThemedText>
                <ThemedText variant="small" color="textSecondary" style={{ textAlign: 'center' }}>
                  {orderId ? `Order #${orderId}` : 'How was your delivery experience?'}
                </ThemedText>
              </Stack>

              {/* Star Row */}
              <Row gap="md" justify="center" style={styles.starRow}>
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const isActive = starValue <= hoverRating;
                  return (
                    <Pressable
                      key={starValue}
                      onPressIn={() => setHoverRating(starValue)}
                      onPressOut={() => setHoverRating(0)}
                      onPress={() => handleRatingPress(starValue)}
                      style={styles.starTouch}
                    >
                      <Icon
                        icon={Star}
                        size="lg"
                        color={isActive ? 'accent' : 'icon'}
                        fill={isActive ? theme.colors.accent : 'transparent'}
                      />
                    </Pressable>
                  );
                })}
              </Row>

              <ThemedText variant="caption" color="textMuted">
                Tap a star to submit your rating instantly.
              </ThemedText>
            </Stack>
          </Card>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 29, 47, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 4,
  },
  content: {
    width: '100%',
  },
  headerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  starRow: {
    marginVertical: 12,
  },
  starTouch: {
    padding: 4,
  },
});
