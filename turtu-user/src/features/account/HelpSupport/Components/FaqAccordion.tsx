import { useCallback, useRef } from 'react';
import { StyleSheet, View, Pressable, Animated } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronDown, ThumbsUp } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectExpandedFaqIds,
  selectFaqFeedback,
  selectSearchQuery,
} from '@/features/account/HelpSupport/Store/Selectors';
import { toggleFaq, setFaqFeedback } from '@/features/account/HelpSupport/Store/HelpSupportSlice';
import type { FaqItem } from '@/features/account/HelpSupport/Types';

type FaqAccordionProps = {
  items: FaqItem[];
  onShowToast: (msg: string, type?: 'success' | 'warn') => void;
};

export function FaqAccordion({ items, onShowToast }: FaqAccordionProps) {
  const dispatch = useAppDispatch();
  const expandedIds = useAppSelector(selectExpandedFaqIds);
  const feedbackGiven = useAppSelector(selectFaqFeedback);
  const searchQuery = useAppSelector(selectSearchQuery);
  const theme = useTheme();

  // Fuzzy matching: filter items based on search query (after 3 chars)
  const filtered = items.filter((item) => {
    if (searchQuery.length < 3) return true;
    const term = searchQuery.toLowerCase();
    const q = item.question.toLowerCase();
    const s = item.searchTerms.toLowerCase();
    return q.includes(term) || s.includes(term);
  });

  const matchCount = filtered.length;

  return (
    <View>
      {filtered.map((item) => (
        <FaqCard
          key={item.id}
          item={item}
          isExpanded={expandedIds.includes(item.id)}
          onToggle={() => dispatch(toggleFaq(item.id))}
          feedbackState={feedbackGiven[item.id]}
          onFeedback={(helpful) => {
            dispatch(setFaqFeedback({ faqId: item.id, helpful }));
            onShowToast(
              helpful
                ? 'Thank you for your feedback!'
                : "Sorry to hear that — start a chat?",
              helpful ? 'success' : 'warn',
            );
          }}
        />
      ))}

      {/* No results state */}
      {searchQuery.length >= 3 && matchCount === 0 && (
        <View style={[styles.emptyCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
          <ThemedText variant="h3" color="text" style={styles.emptyTitle}>
            No articles found
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.emptySub}>
            Try different keywords or start a chat with our team — we usually respond
            within 2 minutes.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

// ── Single FAQ card ──

type FaqCardProps = {
  item: FaqItem;
  isExpanded: boolean;
  onToggle: () => void;
  feedbackState?: 'yes' | 'no';
  onFeedback: (helpful: boolean) => void;
};

function FaqCard({
  item,
  isExpanded,
  onToggle,
  feedbackState,
  onFeedback,
}: FaqCardProps) {
  const theme = useTheme();
  const rotateAnim = useRef(new Animated.Value(isExpanded ? 1 : 0)).current;

  const handleToggle = useCallback(() => {
    Animated.timing(rotateAnim, {
      toValue: isExpanded ? 0 : 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
    onToggle();
  }, [isExpanded, onToggle, rotateAnim]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View
      style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}
    >
      <Pressable
        onPress={handleToggle}
        style={({ pressed }) => [
          styles.header,
          pressed && { backgroundColor: theme.colors.surfaceMuted },
        ]}
        accessibilityRole="button"
        accessibilityLabel={item.question}
      >
        <ThemedText
          variant="smallStrong"
          color="text"
          style={styles.question}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {item.question}
        </ThemedText>

        {item.isPopular && (
          <View style={[styles.popularBadge, { backgroundColor: theme.palette.frost }]}>
            <ThemedText variant="label" style={[styles.popularText, { color: theme.palette.pine }]}>
              POPULAR
            </ThemedText>
          </View>
        )}

        <Animated.View style={{ transform: [{ rotate: rotation }] }}>
          <Icon icon={ChevronDown} color={theme.palette.slate} size={14} strokeWidth={2.4} />
        </Animated.View>
      </Pressable>

      {isExpanded && (
        <View style={styles.body}>
          <View style={[styles.answer, { borderTopColor: theme.colors.border }]}>
            <ThemedText variant="small" color="textSecondary">
              {renderAnswerText(item.answer)}
            </ThemedText>

            {/* Feedback row */}
            <View style={[styles.feedbackRow, { borderTopColor: theme.colors.border }]}>
              {feedbackState ? (
                <ThemedText variant="captionStrong" color="success">
                  Thank you for your feedback!
                </ThemedText>
              ) : (
                <>
                  <ThemedText
                    variant="captionStrong"
                    color="textSecondary"
                    style={styles.helpfulLabel}
                  >
                    Was this helpful?
                  </ThemedText>
                  <Pressable
                    onPress={() => onFeedback(true)}
                    style={({ pressed }) => [
                      styles.feedbackBtn,
                      {
                        backgroundColor: theme.colors.surfaceMuted,
                        borderColor: theme.colors.border,
                      },
                      pressed && styles.feedbackBtnPressed,
                    ]}
                  >
                    <Icon
                      icon={ThumbsUp}
                      color={theme.palette.midnight}
                      size={11}
                      strokeWidth={2.4}
                    />
                    <ThemedText variant="captionStrong" color="text" style={styles.feedbackBtnText}>
                      Yes
                    </ThemedText>
                  </Pressable>
                  <Pressable
                    onPress={() => onFeedback(false)}
                    style={({ pressed }) => [
                      styles.feedbackBtn,
                      {
                        backgroundColor: theme.colors.surfaceMuted,
                        borderColor: theme.colors.border,
                      },
                      pressed && styles.feedbackBtnPressed,
                    ]}
                  >
                    <ThemedText variant="captionStrong" color="text" style={styles.feedbackBtnText}>
                      No
                    </ThemedText>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

function renderAnswerText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|##.*?##)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <ThemedText key={index} variant="smallStrong" color="text">
          {part.slice(2, -2)}
        </ThemedText>
      );
    }
    if (part.startsWith('##') && part.endsWith('##')) {
      return (
        <ThemedText key={index} variant="smallStrong" color="success">
          {part.slice(2, -2)}
        </ThemedText>
      );
    }
    return part;
  });
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  header: {
    padding: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  question: {
    flex: 1,
  },
  popularBadge: {
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  popularText: {
    fontSize: 8.5,
  },
  body: {
    overflow: 'hidden',
  },
  answer: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    borderTopWidth: 1,
    paddingTop: 12,
  },
  feedbackRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helpfulLabel: {
    flex: 1,
  },
  feedbackBtn: {
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 4,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  feedbackBtnPressed: {
    transform: [{ scale: 0.94 }],
  },
  feedbackBtnText: {
    margin: 0,
  },
  emptyCard: {
    marginHorizontal: 16,
    padding: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderRadius: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  emptyTitle: {
    marginBottom: 6,
    textAlign: 'center',
  },
  emptySub: {
    textAlign: 'center',
    marginBottom: 12,
  },
});
