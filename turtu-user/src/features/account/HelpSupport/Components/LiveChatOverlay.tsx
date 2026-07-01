import { useState, useRef, useCallback, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Phone, Paperclip, Send } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectChatMessages,
  selectAgentTyping,
  selectQuickReplyLocked,
} from '@/features/account/HelpSupport/Store/Selectors';
import {
  addChatMessage,
  setAgentTyping,
  lockQuickReply,
  unlockQuickReply,
} from '@/features/account/HelpSupport/Store/HelpSupportSlice';
import { CHAT_AGENT, QUICK_REPLIES } from '@/features/account/HelpSupport/Data/MockData';
import type { ChatMessage } from '@/features/account/HelpSupport/Types';

type LiveChatOverlayProps = {
  visible: boolean;
  onClose: () => void;
  onCallPress: () => void;
  /** Order context to auto-share when entering from order help */
  orderContext?: { orderId: string; merchantName: string } | null;
};

/** Generates a canned agent response based on user input. */
function getCannedResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('track')) {
    return "Let me check… I can see all 3 stores are processing. Magnolia is on the way (8 min), Glen's is picking up, Sapna will arrive in 2 min. Want me to send the live tracking link?";
  }
  if (lower.includes('refund')) {
    return 'Of course. Could you tell me which order or store? I see #LBM4XK29P currently live — is the refund question about this one?';
  }
  if (lower.includes('something')) {
    return "Sure! Tell me a bit more about what's going on and I'll do my best to help. 🙂";
  }
  return 'Got it — let me look into that for you. One moment please…';
}

export function LiveChatOverlay({
  visible,
  onClose,
  onCallPress,
  orderContext,
}: LiveChatOverlayProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const messages = useAppSelector(selectChatMessages);
  const agentTyping = useAppSelector(selectAgentTyping);
  const quickReplyLocked = useAppSelector(selectQuickReplyLocked);
  const [inputText, setInputText] = useState('');
  const [quickRepliesVisible, setQuickRepliesVisible] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  // Auto-share order context when entering from order help
  useEffect(() => {
    if (visible && orderContext && messages.length === 0) {
      dispatch(
        addChatMessage({
          id: 'system-context',
          role: 'system',
          text: `Order #${orderContext.orderId} · ${orderContext.merchantName}`,
          timestamp: '9:41 AM',
        }),
      );
    }
  }, [visible, orderContext]);

  // Seed initial messages if empty
  useEffect(() => {
    if (visible && messages.length === 0) {
      dispatch(
        addChatMessage({
          id: 'system-1',
          role: 'system',
          text: `Connected to ${CHAT_AGENT.name} — usually replies in ${CHAT_AGENT.avgReplyMinutes} min`,
          timestamp: '9:41 AM',
        }),
      );
      dispatch(
        addChatMessage({
          id: 'agent-1',
          role: 'agent',
          text: `Hi Arjun! 👋 I'm ${CHAT_AGENT.name}. I see you have a 3-store live order with Magnolia, Glen's and Sapna. How can I help?`,
          timestamp: '9:41 AM',
        }),
      );
    }
  }, [visible]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      // User message
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: text.trim(),
        timestamp: '9:42 AM',
      };
      dispatch(addChatMessage(userMsg));
      setInputText('');
      setQuickRepliesVisible(false);

      // Agent typing indicator
      setTimeout(() => {
        dispatch(setAgentTyping(true));
        setTimeout(() => {
          dispatch(setAgentTyping(false));
          const agentMsg: ChatMessage = {
            id: `agent-${Date.now()}`,
            role: 'agent',
            text: getCannedResponse(text),
            timestamp: '9:43 AM',
          };
          dispatch(addChatMessage(agentMsg));
        }, 1400);
      }, 400);
    },
    [dispatch],
  );

  const handleQuickReply = useCallback(
    (reply: string) => {
      // Prevent rapid double-tap
      if (quickReplyLocked) return;
      dispatch(lockQuickReply());
      sendMessage(reply);
      setTimeout(() => dispatch(unlockQuickReply()), 1000);
    },
    [dispatch, quickReplyLocked, sendMessage],
  );

  if (!visible) return null;

  const displayItems: Array<
    | { type: 'divider' }
    | { type: 'message'; msg: ChatMessage }
    | { type: 'quickReplies' }
    | { type: 'typing' }
  > = [
    { type: 'divider' as const },
    ...messages.map((msg) => ({ type: 'message' as const, msg })),
    ...(quickRepliesVisible ? [{ type: 'quickReplies' as const }] : []),
    ...(agentTyping ? [{ type: 'typing' as const }] : []),
  ];

  return (
    <KeyboardAvoidingView
      style={[styles.overlay, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.palette.midnight, shadowColor: theme.colors.surfaceInverse }]}>
        <Pressable
          onPress={onClose}
          style={({ pressed }) => [
            styles.headerBtn,
            { backgroundColor: theme.palette.whiteOverlayLight, borderColor: theme.palette.whiteOverlayBorder },
            pressed && styles.headerBtnPressed,
          ]}
          accessibilityLabel="Close chat"
        >
          <Icon icon={ArrowLeft} color={theme.palette.white} size={18} strokeWidth={2.5} />
        </Pressable>

        <View style={[styles.agentAvatar, { backgroundColor: theme.palette.forest, borderColor: theme.palette.whiteOverlayBorder }]}>
          <ThemedText style={[styles.avatarText, { color: theme.colors.primaryOn }]}>{CHAT_AGENT.avatarInitial}</ThemedText>
          <View style={[styles.onlineDot, { backgroundColor: theme.palette.sage, borderColor: theme.palette.midnight }]} />
        </View>

        <View style={styles.agentInfo}>
          <ThemedText variant="h3" color="textOnDark" style={styles.agentName}>
            {CHAT_AGENT.name} · {CHAT_AGENT.role}
          </ThemedText>
          <View style={styles.agentStatusRow}>
            <View style={[styles.agentStatusDot, { backgroundColor: theme.palette.sage }]} />
            <ThemedText variant="caption" style={[styles.agentStatusText, { color: theme.palette.sage }]}>
              Online · Avg reply {CHAT_AGENT.avgReplyMinutes} min
            </ThemedText>
          </View>
        </View>

        <Pressable
          onPress={onCallPress}
          style={({ pressed }) => [
            styles.headerBtn,
            { backgroundColor: theme.palette.whiteOverlayLight, borderColor: theme.palette.whiteOverlayBorder },
            pressed && styles.headerBtnPressed,
          ]}
          accessibilityLabel="Call support"
        >
          <Icon icon={Phone} color={theme.palette.white} size={16} strokeWidth={2.4} />
        </Pressable>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={displayItems}
        keyExtractor={(_, i) => `chat-item-${i}`}
        renderItem={({ item }) => {
          if (item.type === 'divider') {
            return (
              <ThemedText variant="caption" color="textSecondary" style={styles.dayDivider}>
                TODAY · 9:41 AM
              </ThemedText>
            );
          }
          if (item.type === 'message') {
            const { msg } = item;
            if (msg.role === 'system') {
              return (
                <View style={[styles.systemMsg, { backgroundColor: theme.palette.frost }]}>
                  <ThemedText variant="captionStrong" style={[styles.systemMsgText, { color: theme.palette.pine }]}>
                    {msg.text}
                  </ThemedText>
                </View>
              );
            }
            return (
              <View
                style={[
                  styles.msgBubble,
                  { shadowColor: theme.colors.surfaceInverse },
                  msg.role === 'agent'
                    ? [styles.agentBubble, { backgroundColor: theme.colors.surface }]
                    : [styles.userBubble, { backgroundColor: theme.palette.midnight }],
                ]}
              >
                <ThemedText
                  variant="small"
                  color={msg.role === 'agent' ? 'text' : 'textOnDark'}
                >
                  {msg.text}
                </ThemedText>
                <ThemedText
                  variant="captionStrong"
                  color={msg.role === 'agent' ? 'textSecondary' : 'textOnDark'}
                  style={[styles.msgTime, msg.role === 'user' && { opacity: 0.6 }]}
                >
                  {msg.timestamp}
                </ThemedText>
              </View>
            );
          }
          if (item.type === 'quickReplies') {
            return (
              <View style={styles.quickReplyRow}>
                {QUICK_REPLIES.map((reply) => (
                  <Pressable
                    key={reply}
                    onPress={() => handleQuickReply(reply)}
                    style={({ pressed }) => [
                      styles.quickReply,
                      { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                      pressed && [styles.quickReplyPressed, { borderColor: theme.palette.forest }],
                    ]}
                  >
                    <ThemedText variant="captionStrong" color="text">
                      {reply}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            );
          }
          if (item.type === 'typing') {
            return (
              <View style={[styles.typingWrap, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
                <View style={[styles.typingDot, { backgroundColor: theme.palette.slate, opacity: 0.4 }]} />
                <View style={[styles.typingDot, { backgroundColor: theme.palette.slate, opacity: 0.6 }]} />
                <View style={[styles.typingDot, { backgroundColor: theme.palette.slate, opacity: 0.8 }]} />
              </View>
            );
          }
          return null;
        }}
        style={[styles.messagesList, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
      />

      {/* Input bar */}
      <View style={[styles.inputBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, shadowColor: theme.colors.surfaceInverse }]}>
        <Pressable style={[styles.attachBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
          <Icon icon={Paperclip} color={theme.palette.slate} size={16} strokeWidth={2.4} />
        </Pressable>
        <TextInput
          style={[styles.inputField, {
            backgroundColor: theme.colors.surfaceMuted,
            borderColor: theme.colors.border,
            color: theme.colors.text,
            fontFamily: theme.typography.bodyStrong.fontFamily,
          }]}
          placeholder="Type a message..."
          placeholderTextColor={theme.palette.slate}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => sendMessage(inputText)}
          returnKeyType="send"
          accessibilityLabel="Chat message input"
        />
        <Pressable
          onPress={() => sendMessage(inputText)}
          style={({ pressed }) => [
            styles.sendBtn,
            { backgroundColor: theme.palette.midnight, shadowColor: theme.colors.surfaceInverse },
            pressed && styles.sendBtnPressed,
          ]}
          accessibilityLabel="Send message"
        >
          <Icon icon={Send} color={theme.palette.amber} size={14} strokeWidth={2.5} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
  },
  header: {
    paddingTop: 47,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 8,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBtnPressed: {
    transform: [{ scale: 0.94 }],
  },
  agentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    position: 'relative',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
  agentInfo: {
    flex: 1,
    minWidth: 0,
  },
  agentName: {
  },
  agentStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  agentStatusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  agentStatusText: {
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    gap: 12,
  },
  dayDivider: {
    textAlign: 'center',
    paddingVertical: 4,
  },
  systemMsg: {
    alignSelf: 'center',
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  systemMsgText: {
  },
  msgBubble: {
    maxWidth: '78%',
    padding: 10,
    paddingHorizontal: 13,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  agentBubble: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  msgTime: {
    marginTop: 3,
  },
  quickReplyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  quickReply: {
    borderWidth: 1.5,
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  quickReplyPressed: {
    transform: [{ scale: 0.96 }],
  },
  typingWrap: {
    alignSelf: 'flex-start',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    gap: 4,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  inputBar: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 4,
  },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputField: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 100,
    paddingVertical: 9,
    paddingHorizontal: 14,
    fontSize: 13,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 12,
    elevation: 4,
  },
  sendBtnPressed: {
    transform: [{ scale: 0.94 }],
  },
});
