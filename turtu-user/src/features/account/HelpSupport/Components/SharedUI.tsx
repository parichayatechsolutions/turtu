import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight, MapPin, Clock, Package, AlertTriangle, MessageSquare, X, XCircle, FileText } from '@/icons';
import type { OrderHelpOption, TopicArticle, TopicKey } from '@/features/account/HelpSupport/Types';
import type { Ticket } from '@/features/account/HelpSupport/Types';

// ═══ Section Title ═══

type SectionTitleProps = {
  title: string;
  action?: string;
  onAction?: () => void;
};

export function SectionTitle({ title, action, onAction }: SectionTitleProps) {
  return (
    <View style={styles.sectionTitle}>
      <ThemedText variant="label" color="textSecondary" style={styles.sectionText}>
        {title}
      </ThemedText>
      {action && (
        <Pressable onPress={onAction}>
          <ThemedText variant="label" color="primary" style={styles.sectionAction}>
            {action}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

// ═══ Bottom Sheet Wrapper ═══

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function BottomSheet({ visible, onClose, children }: BottomSheetProps) {
  const theme = useTheme();

  if (!visible) return null;

  return (
    <>
      <Pressable style={[styles.scrim, { backgroundColor: theme.colors.backdrop }]} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
        <View style={[styles.sheetHandle, { backgroundColor: theme.colors.border }]} />
        <View style={styles.sheetContent}>{children}</View>
      </View>
    </>
  );
}

// ═══ Sheet Header ═══

type SheetHeaderProps = {
  title: string;
  subtitle: string;
  onClose: () => void;
};

export function SheetHeader({ title, subtitle, onClose }: SheetHeaderProps) {
  const theme = useTheme();

  return (
    <View style={styles.sheetHeader}>
      <View style={styles.sheetTitleWrap}>
        <ThemedText variant="h2" color="text" style={styles.sheetTitle}>
          {title}
        </ThemedText>
        <ThemedText variant="captionStrong" color="textSecondary" style={styles.sheetSub}>
          {subtitle}
        </ThemedText>
      </View>
      <Pressable
        onPress={onClose}
        style={styles.sheetCloseBtn}
        accessibilityLabel="Close"
      >
        <Icon icon={X} color={theme.palette.slate} size={16} strokeWidth={2.4} />
      </Pressable>
    </View>
  );
}

// ═══ Order Help Options List ═══

const HELP_ICONS = {
  track: MapPin,
  late: Clock,
  missing: Package,
  quality: AlertTriangle,
  agent: MessageSquare,
  cancel: XCircle,
} as const;

type OrderHelpOptionsProps = {
  options: OrderHelpOption[];
  onSelect: (action: string) => void;
};

export function OrderHelpOptions({ options, onSelect }: OrderHelpOptionsProps) {
  const theme = useTheme();

  const ICON_BG: Record<string, string> = {
    steel: theme.palette.steel,
    forest: theme.palette.forest,
    gold: theme.palette.amber,
    danger: theme.palette.dangerSurface,
  };

  const ICON_COLOR: Record<string, string> = {
    steel: theme.palette.white,
    forest: theme.palette.white,
    gold: theme.palette.midnight,
    danger: theme.palette.danger,
  };

  return (
    <View style={styles.optionsList}>
      {options.map((opt) => (
        <Pressable
          key={opt.action}
          onPress={() => onSelect(opt.action)}
          disabled={opt.disabled}
          style={({ pressed }) => [
            styles.optionRow,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
            pressed && { borderColor: theme.palette.forest, backgroundColor: theme.palette.frost, transform: [{ scale: 0.99 }] },
            opt.disabled && styles.optionDisabled,
          ]}
          accessibilityLabel={opt.title}
        >
          <View
            style={[
              styles.optionIcon,
              { backgroundColor: ICON_BG[opt.iconVariant] },
            ]}
          >
            <Icon
              icon={HELP_ICONS[opt.action]}
              color={ICON_COLOR[opt.iconVariant]}
              size={16}
              strokeWidth={2.4}
            />
          </View>
          <View style={styles.optionText}>
            <ThemedText
              variant="smallStrong"
              color={opt.iconVariant === 'danger' ? 'danger' : 'text'}
              style={styles.optionTitle}
            >
              {opt.title}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={styles.optionSub}>
              {opt.subtitle}
            </ThemedText>
          </View>
          <Icon icon={ChevronRight} color={theme.palette.slate} size={13} strokeWidth={2.4} />
        </Pressable>
      ))}
    </View>
  );
}

// ═══ Topic Articles List ═══

type TopicArticlesListProps = {
  articles: TopicArticle[];
  onArticlePress: (title: string) => void;
};

export function TopicArticlesList({ articles, onArticlePress }: TopicArticlesListProps) {
  const theme = useTheme();

  const ICON_BG: Record<string, string> = {
    steel: theme.palette.steel,
    forest: theme.palette.forest,
    gold: theme.palette.amber,
    danger: theme.palette.dangerSurface,
  };

  const ICON_COLOR: Record<string, string> = {
    steel: theme.palette.white,
    forest: theme.palette.white,
    gold: theme.palette.midnight,
    danger: theme.palette.danger,
  };

  return (
    <View style={styles.optionsList}>
      {articles.map((article, i) => (
        <Pressable
          key={i}
          onPress={() => onArticlePress(article.title)}
          style={({ pressed }) => [
            styles.optionRow,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
            pressed && { borderColor: theme.palette.forest, backgroundColor: theme.palette.frost, transform: [{ scale: 0.99 }] },
          ]}
          accessibilityLabel={article.title}
        >
          <View
            style={[
              styles.optionIcon,
              { backgroundColor: ICON_BG[article.iconVariant] },
            ]}
          >
            <Icon
              icon={FileText}
              color={ICON_COLOR[article.iconVariant]}
              size={14}
              strokeWidth={2.4}
            />
          </View>
          <View style={styles.optionText}>
            <ThemedText variant="smallStrong" color="text" style={styles.optionTitle}>
              {article.title}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={styles.optionSub}>
              {article.summary}
            </ThemedText>
          </View>
          <Icon icon={ChevronRight} color={theme.palette.slate} size={13} strokeWidth={2.4} />
        </Pressable>
      ))}
    </View>
  );
}

// ═══ Ticket Detail Timeline ═══

type TicketTimelineProps = {
  ticket: Ticket;
};

export function TicketTimeline({ ticket }: TicketTimelineProps) {
  const theme = useTheme();

  return (
    <View style={styles.timelineWrap}>
      <ThemedText variant="label" color="textSecondary" style={styles.timelineTitle}>
        PROGRESS
      </ThemedText>
      {ticket.timeline.map((step, i) => {
        const isLast = i === ticket.timeline.length - 1;
        const isDone = step.status === 'done';
        const isActive = step.status === 'active';
        const isFailed = step.status === 'failed';

        return (
          <View key={step.id} style={styles.timelineRow}>
            {/* Vertical line */}
            {!isLast && (
               <View
                 style={[
                   styles.timelineLine,
                   { backgroundColor: theme.colors.border },
                   isDone && { backgroundColor: theme.palette.forest },
                 ]}
               />
            )}
            {/* Dot */}
            <View
              style={[
                styles.timelineDot,
                { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
                isDone && {
                  backgroundColor: theme.palette.forest,
                  borderColor: theme.palette.forest,
                },
                isActive && { borderColor: theme.palette.gold },
                isFailed && {
                  backgroundColor: theme.palette.dangerSurface,
                  borderColor: theme.palette.danger,
                },
              ]}
            >
              {isDone && <View style={[styles.timelineDotInner, { backgroundColor: theme.palette.white }]} />}
              {isActive && <View style={[styles.timelineDotActive, { backgroundColor: theme.palette.gold }]} />}
            </View>
            {/* Text */}
            <View style={styles.timelineText}>
              <ThemedText
                variant="smallStrong"
                color={isDone ? 'text' : isActive ? 'warning' : isFailed ? 'danger' : 'textSecondary'}
                style={styles.timelineStep}
              >
                {step.label}
              </ThemedText>
              <ThemedText variant="captionStrong" color="textSecondary">
                {step.timestamp}
              </ThemedText>
            </View>
          </View>
        );
      })}
    </View>
  );
}

// ═══ Styles ═══

const styles = StyleSheet.create({
  // Section title
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionText: {
  },
  sectionAction: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  // Bottom sheet
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 40,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    zIndex: 41,
    maxHeight: '88%',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
    elevation: 12,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  sheetContent: {
    padding: 14,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  // Sheet header
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  sheetTitleWrap: {
    flex: 1,
  },
  sheetTitle: {
  },
  sheetSub: {
    marginTop: 2,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Options list
  optionsList: {
    gap: 6,
    marginTop: 14,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  optionDisabled: {
    opacity: 0.4,
  },
  optionIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
  },
  optionSub: {
    marginTop: 2,
  },

  // Timeline
  timelineWrap: {
    marginTop: 14,
  },
  timelineTitle: {
    marginBottom: 10,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    position: 'relative',
    paddingBottom: 14,
  },
  timelineLine: {
    position: 'absolute',
    top: 18,
    bottom: -6,
    left: 8,
    width: 2,
  },
  timelineDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  timelineDotInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  timelineDotActive: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  timelineText: {
    flex: 1,
  },
  timelineStep: {
  },
});
