import { useState, useRef } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView, Image, Platform } from 'react-native';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Send, X } from '@/icons';
import { useTheme } from '@/theme';

type ChatSheetProps = {
  visible: boolean;
  onClose: () => void;
  storeName: string;
  storeEmoji: string;
  storeImage?: any;
  onSend: (message: string) => void;
};

type ChatMessage = {
  id: string;
  text: string;
  from: 'store' | 'me';
  time: string;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'm1', from: 'store', text: 'Welcome! How can we help you today? 🍰', time: '2:14 PM' },
  { id: 'm2', from: 'me', text: 'Hi! Do you have eggless options for the Red Velvet?', time: 'just now' },
  { id: 'm3', from: 'store', text: 'Yes! Our Red Velvet is available eggless on request. Add a note or message when placing it. ✨', time: '1 min ago' },
];

export function ChatSheet({
  visible,
  onClose,
  storeName,
  storeEmoji,
  storeImage,
  onSend,
}: ChatSheetProps) {
  const theme = useTheme();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const inputRef = useRef<TextInput>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      from: 'me',
      text: input.trim(),
      time: 'just now',
    };
    setMessages((prev) => [...prev, newMsg]);
    onSend(newMsg.text);
    setInput('');
  };

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      {/* Custom Header matching the design mockup */}
      <View style={styles.header}>
        <View style={[styles.headerEmojiWrap, storeImage && { backgroundColor: 'transparent' }]}>
          {storeImage ? (
            <Image source={storeImage} style={{ width: 48, height: 48, borderRadius: 14 }} resizeMode="cover" />
          ) : (
            <ThemedText style={styles.headerEmoji}>{storeEmoji}</ThemedText>
          )}
        </View>
        <View style={styles.headerTextWrap}>
          <ThemedText variant="h2">{storeName}</ThemedText>
          <View style={styles.headerStatusRow}>
            <View style={[styles.onlineDot, { backgroundColor: theme.palette.pine }]} />
            <ThemedText variant="caption" color="textSecondary">
              Online · <ThemedText variant="captionStrong" style={{ color: theme.palette.pine }}>Replies in ~5 min</ThemedText>
            </ThemedText>
          </View>
        </View>
        <TouchableOpacity
          onPress={onClose}
          style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
        >
          <Icon icon={X} color="textSecondary" size="sm" />
        </TouchableOpacity>
      </View>

      {/* Chat message thread */}
      <ScrollView
        style={[styles.chatArea, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={{ padding: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => {
          const isMe = msg.from === 'me';
          return (
            <View key={msg.id} style={[styles.msgWrap, isMe ? styles.msgRight : styles.msgLeft]}>
              <View
                style={[
                  styles.bubble,
                  isMe
                    ? { backgroundColor: theme.colors.secondary, borderRadius: 12, borderBottomRightRadius: 4 }
                    : {
                      backgroundColor: theme.colors.surface,
                      borderRadius: 12,
                      borderBottomLeftRadius: 4,
                      borderWidth: 1,
                      borderColor: theme.colors.border,
                    },
                ]}
              >
                <ThemedText
                  variant="body"
                  style={[
                    styles.bubbleText,
                    { color: isMe ? theme.colors.textOnDark : theme.colors.text },
                  ]}
                >
                  {msg.text}
                </ThemedText>
              </View>
              <ThemedText style={[styles.msgTime, { color: theme.colors.textSecondary }, isMe && { textAlign: 'right' }]}>
                {isMe ? 'You' : storeName} · {msg.time}
              </ThemedText>
            </View>
          );
        })}
      </ScrollView>

      {/* Compose bar */}
      <View
        style={[
          styles.compose,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}
      >
        <TextInput
          ref={inputRef}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          placeholderTextColor={theme.colors.textMuted}
          style={[styles.composeInput, { color: theme.colors.text }]}
          onSubmitEditing={handleSend}
          returnKeyType="send"
          blurOnSubmit={false}
        />
        <TouchableOpacity
          onPress={handleSend}
          activeOpacity={0.8}
          style={[styles.sendBtn, { backgroundColor: theme.colors.secondary }]}
        >
          <Icon icon={Send} size={14} color="textOnDark" />
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerEmojiWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E6D3B3', // Beige tone to match image
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerEmoji: {
    fontSize: 24,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatArea: {
    borderRadius: 14,
    marginBottom: 14,
    height: 280, // Fixed height so the sheet never changes size
  },
  msgWrap: {
    maxWidth: '75%',
    marginBottom: 8,
  },
  msgLeft: {
    alignSelf: 'flex-start',
  },
  msgRight: {
    alignSelf: 'flex-end',
  },
  bubble: {
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  bubbleText: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  msgTime: {
    fontSize: 9,
    marginTop: 2,
    paddingHorizontal: 4,
  },
  compose: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  composeInput: {
    flex: 1,
    fontSize: 12.5,
  },
  sendBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});
