import { useState, useCallback, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Animated,
  Linking,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSearchQuery, selectIsOnline } from '@/features/account/HelpSupport/Store/Selectors';

// Components
import { HeroHeader } from '@/features/account/HelpSupport/Components/HeroHeader';
import { QuickContactTiles } from '@/features/account/HelpSupport/Components/QuickContactTiles';
import { TicketCard } from '@/features/account/HelpSupport/Components/TicketCard';
import { OrderHelpCard } from '@/features/account/HelpSupport/Components/OrderHelpCard';
import { TopicsGrid } from '@/features/account/HelpSupport/Components/TopicsGrid';
import { FaqAccordion } from '@/features/account/HelpSupport/Components/FaqAccordion';
import { FooterSection } from '@/features/account/HelpSupport/Components/FooterSection';
import { LiveChatOverlay } from '@/features/account/HelpSupport/Components/LiveChatOverlay';
import { CallModal } from '@/features/account/HelpSupport/Components/CallModal';
import {
  SectionTitle,
  BottomSheet,
  SheetHeader,
  OrderHelpOptions,
  TopicArticlesList,
  TicketTimeline,
} from '@/features/account/HelpSupport/Components/SharedUI';

// Data
import {
  ACTIVE_TICKET,
  RECENT_ORDERS,
  TOPICS,
  FAQ_ITEMS,
  ORDER_HELP_OPTIONS,
  CALL_NUMBERS,
} from '@/features/account/HelpSupport/Data/MockData';
import type { RecentOrder, TopicKey } from '@/features/account/HelpSupport/Types';

export function HelpSupportScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { openChat } = useLocalSearchParams<{ openChat?: string }>();
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(selectSearchQuery);
  const isOnline = useAppSelector(selectIsOnline);

  // ── Overlay / modal states ──
  const [chatVisible, setChatVisible] = useState(false);
  const [callModalVisible, setCallModalVisible] = useState(false);
  const [orderHelpVisible, setOrderHelpVisible] = useState(false);
  const [ticketDetailVisible, setTicketDetailVisible] = useState(false);
  const [topicSheetVisible, setTopicSheetVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<RecentOrder | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<TopicKey | null>(null);
  const [chatOrderContext, setChatOrderContext] = useState<{
    orderId: string;
    merchantName: string;
  } | null>(null);

  useEffect(() => {
    if (openChat === 'true') {
      setChatVisible(true);
    }
  }, [openChat]);

  // ── Toast ──
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'default' | 'success' | 'warn'>('default');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (msg: string, type: 'default' | 'success' | 'warn' = 'default') => {
      setToastMessage(msg);
      setToastType(type);
      setToastVisible(true);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastVisible(false), 2400);
    },
    [],
  );

  // ── Handlers ──

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleOpenChat = useCallback(() => {
    setChatVisible(true);
  }, []);

  const handleOpenCall = useCallback(() => {
    setCallModalVisible(true);
  }, []);

  const handleEmailPress = useCallback(() => {
    showToast('→ help@localbites.app · Reply within 12h');
  }, [showToast]);

  const handleCallConfirm = useCallback(() => {
    setCallModalVisible(false);
    showToast(`📞 Connecting to LocalBites support · ${CALL_NUMBERS.tollFree}`, 'success');
    // Attempt native dialer
    if (Platform.OS !== 'web') {
      Linking.openURL(`tel:${CALL_NUMBERS.tollFree.replace(/-/g, '')}`).catch(() => {
        showToast(
          `Unable to open dialer. Call us at ${CALL_NUMBERS.tollFree}`,
          'warn',
        );
      });
    }
  }, [showToast]);

  const handleOrderPress = useCallback((order: RecentOrder) => {
    setSelectedOrder(order);
    setOrderHelpVisible(true);
  }, []);

  const handleOrderHelpAction = useCallback(
    (action: string) => {
      setOrderHelpVisible(false);
      if (action === 'agent' && selectedOrder) {
        setChatOrderContext({
          orderId: selectedOrder.id,
          merchantName: selectedOrder.merchantNames.join(' + '),
        });
        setTimeout(() => setChatVisible(true), 300);
        return;
      }
      const labels: Record<string, string> = {
        track: '→ Live tracking screen',
        late: '→ Late-order compensation flow',
        missing: '→ Report missing item · Photo upload',
        quality: '→ Quality issue form',
        cancel: '→ Cancel order confirmation',
      };
      showToast(labels[action] ?? '→ Action', 'success');
    },
    [selectedOrder, showToast],
  );

  const handleTicketPress = useCallback(() => {
    setTicketDetailVisible(true);
  }, []);

  const handleTicketReply = useCallback(() => {
    setTicketDetailVisible(false);
    setTimeout(() => setChatVisible(true), 300);
  }, []);

  const handleTopicPress = useCallback((key: TopicKey) => {
    setSelectedTopic(key);
    setTopicSheetVisible(true);
  }, []);

  const handleTopicArticlePress = useCallback(
    (title: string) => {
      setTopicSheetVisible(false);
      showToast(`→ ${title}`);
    },
    [showToast],
  );

  const handleFooterLink = useCallback(
    (id: string) => {
      if (id === 'community' && !isOnline) {
        showToast('Internet connection required for Community forum', 'warn');
        return;
      }
      const labels: Record<string, string> = {
        bug: '→ Bug report form',
        community: '→ community.localbites.app',
        about: '→ About LocalBites',
      };
      showToast(labels[id] ?? '→ Link');
    },
    [isOnline, showToast],
  );

  // Build article counts for topics grid
  const articleCounts = Object.fromEntries(
    Object.entries(TOPICS).map(([key, topic]) => [key, topic.articleCount]),
  ) as Record<TopicKey, number>;

  // Match count for search
  const searchActive = searchQuery.length >= 3;
  const faqMatchCount = searchActive
    ? FAQ_ITEMS.filter((item) => {
        const term = searchQuery.toLowerCase();
        return (
          item.question.toLowerCase().includes(term) ||
          item.searchTerms.toLowerCase().includes(term)
        );
      }).length
    : FAQ_ITEMS.length;

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      {/* Main content */}
      <ScrollView
        style={[styles.bodyScroll, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <HeroHeader onBack={handleBack} />

        {/* Quick contact tiles */}
        <QuickContactTiles
          onChat={handleOpenChat}
          onCall={handleOpenCall}
          onEmail={handleEmailPress}
        />

        {/* Open ticket */}
        <SectionTitle title="Open ticket · 1 active" />
        <TicketCard ticket={ACTIVE_TICKET} onPress={handleTicketPress} />

        {/* Recent orders */}
        <SectionTitle
          title="Need help with a recent order?"
          action="SEE ALL"
          onAction={() => router.push('/order-history')}
        />
        {RECENT_ORDERS.map((order) => (
          <OrderHelpCard
            key={order.id}
            order={order}
            onPress={handleOrderPress}
          />
        ))}

        {/* Help topics */}
        <SectionTitle title="Browse by topic" />
        <TopicsGrid
          articleCounts={articleCounts}
          onTopicPress={handleTopicPress}
        />

        {/* Popular FAQs */}
        <SectionTitle
          title={`Popular questions · ${
            searchActive ? `${faqMatchCount} match${faqMatchCount !== 1 ? 'es' : ''}` : 'Top 5 right now'
          }`}
        />
        <FaqAccordion items={FAQ_ITEMS} onShowToast={showToast} />

        {/* Footer */}
        <FooterSection onLinkPress={handleFooterLink} />
      </ScrollView>

      {/* ═══ Overlays ═══ */}

      {/* Live chat */}
      <LiveChatOverlay
        visible={chatVisible}
        onClose={() => setChatVisible(false)}
        onCallPress={() => {
          setCallModalVisible(true);
        }}
        orderContext={chatOrderContext}
      />

      {/* Order help bottom sheet */}
      <BottomSheet
        visible={orderHelpVisible}
        onClose={() => setOrderHelpVisible(false)}
      >
        <SheetHeader
          title={selectedOrder?.merchantNames.join(' + ') ?? 'Order help'}
          subtitle={
            selectedOrder
              ? `#${selectedOrder.id} · ${
                  selectedOrder.status === 'LIVE'
                    ? `${selectedOrder.merchantNames.length} stores · Live`
                    : 'Delivered yesterday'
                }`
              : ''
          }
          onClose={() => setOrderHelpVisible(false)}
        />
        <OrderHelpOptions
          options={ORDER_HELP_OPTIONS}
          onSelect={handleOrderHelpAction}
        />
      </BottomSheet>

      {/* Ticket detail bottom sheet */}
      <BottomSheet
        visible={ticketDetailVisible}
        onClose={() => setTicketDetailVisible(false)}
      >
        <SheetHeader
          title="Ticket details"
          subtitle={`${ACTIVE_TICKET.id} · Opened ${ACTIVE_TICKET.createdDate}`}
          onClose={() => setTicketDetailVisible(false)}
        />

        {/* Ticket detail card */}
        <View style={[styles.ticketDetailCard, { backgroundColor: theme.colors.warningSurface, borderColor: theme.palette.gold }]}>
          <View style={styles.ticketDetailHeader}>
            <View style={[styles.ticketDetailTag, { backgroundColor: theme.palette.gold }]}>
              <ThemedText variant="label" style={[styles.ticketDetailTagText, { color: theme.palette.white }]}>
                AGENT REPLYING
              </ThemedText>
            </View>
            <ThemedText variant="captionStrong" color="text" style={styles.ticketDetailId}>
              {ACTIVE_TICKET.id}
            </ThemedText>
          </View>

          <ThemedText variant="smallStrong" color="text" style={styles.ticketDetailSubject}>
            {ACTIVE_TICKET.subject}
          </ThemedText>

          <ThemedText variant="small" color="textSecondary" style={styles.ticketDetailMsg}>
            "Hi Arjun! Sorry to hear about the cold delivery. I've initiated a
            partial refund of{' '}
            <ThemedText variant="smallStrong" color="success">
              ₹120
            </ThemedText>{' '}
            to your wallet. The full refund of ₹782 has been escalated. You'll
            hear back within 4 hours." —{' '}
            <ThemedText variant="smallStrong" color="text">Priya</ThemedText>
          </ThemedText>

          <View style={[styles.ticketMetaGrid, { borderTopColor: theme.colors.border }]}>
            <View>
              <ThemedText variant="label" color="textSecondary" style={styles.ticketMetaLabel}>
                RELATED ORDER
              </ThemedText>
              <ThemedText variant="captionStrong" color="text" style={styles.ticketMetaValue}>
                {ACTIVE_TICKET.relatedOrderId}
              </ThemedText>
            </View>
            <View>
              <ThemedText variant="label" color="textSecondary" style={styles.ticketMetaLabel}>
                RESPONSE TIME
              </ThemedText>
              <ThemedText variant="captionStrong" color="text" style={styles.ticketMetaValue}>
                {ACTIVE_TICKET.responseTime}
              </ThemedText>
            </View>
          </View>
        </View>

        <TicketTimeline ticket={ACTIVE_TICKET} />
      </BottomSheet>

      {/* Topic browse bottom sheet */}
      <BottomSheet
        visible={topicSheetVisible}
        onClose={() => setTopicSheetVisible(false)}
      >
        {selectedTopic && TOPICS[selectedTopic] && (
          <>
            <SheetHeader
              title={TOPICS[selectedTopic].name}
              subtitle={`${TOPICS[selectedTopic].articleCount} articles · curated for you`}
              onClose={() => setTopicSheetVisible(false)}
            />
            <TopicArticlesList
              articles={TOPICS[selectedTopic].articles}
              onArticlePress={handleTopicArticlePress}
            />
          </>
        )}
      </BottomSheet>

      {/* Call modal */}
      <CallModal
        visible={callModalVisible}
        onClose={() => setCallModalVisible(false)}
        onCallConfirm={handleCallConfirm}
      />

      {/* Toast */}
      {toastVisible && (
        <View
          style={[
            styles.toast,
            toastType === 'success' && { backgroundColor: theme.palette.forest },
            toastType === 'warn' && { backgroundColor: theme.palette.gold },
            toastType === 'default' && { backgroundColor: theme.palette.midnight },
          ]}
        >
          <ThemedText
            variant="smallStrong"
            style={[
              styles.toastText,
              toastType === 'warn' ? { color: theme.palette.midnight } : { color: theme.palette.white },
            ]}
          >
            {toastMessage}
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    position: 'relative',
  },
  bodyScroll: {
    flex: 1,
    zIndex: 6,
  },
  bodyContent: {
    paddingBottom: 32,
  },

  // Ticket detail card
  ticketDetailCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
    marginBottom: 14,
  },
  ticketDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  ticketDetailTag: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  ticketDetailTagText: {
  },
  ticketDetailId: {
  },
  ticketDetailSubject: {
    marginBottom: 6,
  },
  ticketDetailMsg: {
    marginBottom: 8,
  },
  ticketMetaGrid: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  ticketMetaLabel: {
    marginBottom: 2,
  },
  ticketMetaValue: {
  },

  // Toast
  toast: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    transform: [{ translateX: -160 }],
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    zIndex: 70,
    maxWidth: 320,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
  toastText: {
    textAlign: 'center',
  },
});
