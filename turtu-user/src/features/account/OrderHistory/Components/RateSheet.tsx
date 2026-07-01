import { useState } from 'react';
import { View, Pressable, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { RepoOrder } from '@/services/OrderRepo';

type RateSheetProps = {
  visible: boolean;
  onClose: () => void;
  order: RepoOrder | null;
  onSubmit: (rating: number, feedback?: string) => void;
};

const STAR_LABELS: Record<number, string> = {
  1: '😞 Poor experience',
  2: '😕 Below expectations',
  3: '🙂 Good',
  4: '😊 Great',
  5: '🎉 Excellent!',
};

export function RateSheet({ visible, onClose, order, onSubmit }: RateSheetProps) {
  const theme = useTheme();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  if (!visible || !order) return null;

  const handleSubmit = () => {
    if (rating === 0) return;
    onSubmit(rating, rating <= 2 ? feedback : undefined);
    setRating(0);
    setFeedback('');
  };

  const handleClose = () => {
    setRating(0);
    setFeedback('');
    onClose();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 50,
        justifyContent: 'flex-end',
      }}
    >
      <Pressable
        onPress={handleClose}
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: theme.palette.inkOverlayMid,
        }}
      />
      <View
        style={{
          backgroundColor: theme.colors.surface,
          borderTopLeftRadius: theme.radii.sheet,
          borderTopRightRadius: theme.radii.sheet,
          paddingBottom: 34,
          maxHeight: '85%',
        }}
      >
        <View
          style={{
            width: 36,
            height: 4,
            backgroundColor: theme.colors.border,
            borderRadius: 2,
            alignSelf: 'center',
            marginTop: theme.spacing.md,
          }}
        />
        <View style={{ padding: theme.spacing.xl }}>
          <ThemedText variant="h2" style={{ marginBottom: theme.spacing.sm }}>
            Rate your order
          </ThemedText>
          <ThemedText variant="small" color="textSecondary" style={{ textAlign: 'center' }}>
            How was your order from{' '}
            <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
              {order.merchantName}
            </ThemedText>
            ?
          </ThemedText>
          <ThemedText
            variant="caption"
            color="textSecondary"
            style={{ textAlign: 'center', marginTop: 4 }}
          >
            {order.orderId} · ₹{order.totalAmount}
          </ThemedText>

          {/* Stars */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: theme.spacing.sm,
              marginVertical: theme.spacing.lg,
            }}
          >
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= rating;
              return (
                <Pressable
                  key={star}
                  onPress={() => setRating(star)}
                  style={({ pressed }) => ({
                    padding: 4,
                    opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ThemedText
                      style={{
                        fontSize: 36,
                        lineHeight: 40,
                        color: filled ? theme.palette.gold : theme.colors.border,
                      }}
                    >
                      ★
                    </ThemedText>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Label */}
          <ThemedText
            variant="bodyStrong"
            style={{
              textAlign: 'center',
              color: rating > 0 ? theme.palette.gold : theme.colors.textMuted,
              marginBottom: theme.spacing.md,
            }}
          >
            {rating > 0 ? STAR_LABELS[rating] : 'Tap a star to rate'}
          </ThemedText>

          {/* Feedback for low rating */}
          {rating > 0 && rating <= 2 && (
            <TextInput
              value={feedback}
              onChangeText={setFeedback}
              placeholder="Tell us what went wrong..."
              placeholderTextColor={theme.colors.textMuted}
              multiline
              style={{
                borderWidth: 1.5,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.card,
                padding: theme.spacing.md,
                minHeight: 80,
                fontFamily: theme.fontFamilies.body,
                fontSize: 13,
                color: theme.colors.text,
                marginBottom: theme.spacing.md,
                textAlignVertical: 'top',
              }}
            />
          )}

          {/* Actions */}
          <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
            <Pressable
              onPress={handleClose}
              style={({ pressed }) => ({
                flex: 1,
                height: 48,
                borderRadius: theme.radii.card,
                borderWidth: 1.5,
                borderColor: theme.colors.border,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <ThemedText variant="labelStrong" style={{ color: theme.colors.text }}>
                SKIP
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              disabled={rating === 0}
              style={({ pressed }) => ({
                flex: 1,
                height: 48,
                borderRadius: theme.radii.card,
                backgroundColor: rating === 0 ? theme.colors.border : theme.palette.midnight,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <ThemedText
                variant="labelStrong"
                color={rating === 0 ? 'textMuted' : 'textOnDark'}
              >
                SUBMIT
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
