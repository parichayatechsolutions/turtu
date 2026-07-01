import { useState, useEffect } from 'react';
import { View, TextInput, Pressable, Modal, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search, Clock, X, Tag } from '@/icons';
import { Row, Stack, Divider } from '@/components/layout';

interface GrocerySearchOverlayProps {
  visible: boolean;
  onClose: () => void;
  onSearch: (term: string) => void;
  onTrendingTap: (category: string) => void;
}

const MOCK_HISTORY = ['Amul butter', 'Whole wheat bread', 'Eggs 12 pack'];
const MOCK_TRENDING = [
  { name: 'milk', isHot: true },
  { name: 'bread', isHot: true },
  { name: 'eggs', isHot: false },
  { name: 'tomato', isHot: false },
  { name: 'amul butter', isHot: false },
  { name: 'basmati rice', isHot: false },
  { name: 'curd', isHot: false },
  { name: 'paneer', isHot: false },
];

export function GrocerySearchOverlay({ visible, onClose, onSearch, onTrendingTap }: GrocerySearchOverlayProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState(MOCK_HISTORY);

  // Reset query when closed
  useEffect(() => {
    if (!visible) setQuery('');
  }, [visible]);

  return (
    <Modal visible={visible} animationType="fade" transparent={false} onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <View style={{ paddingTop: insets.top, backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
          <Row align="center" gap="sm" style={{ padding: theme.spacing.md }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: theme.radii.pill, paddingHorizontal: theme.spacing.md, height: 44 }}>
              <Icon icon={Search} size="sm" color="textSecondary" />
              <TextInput
                autoFocus
                value={query}
                onChangeText={setQuery}
                placeholder="Search 'amul butter'"
                placeholderTextColor={theme.colors.textSecondary}
                onSubmitEditing={() => onSearch(query)}
                returnKeyType="search"
                style={{ flex: 1, marginLeft: theme.spacing.sm, fontSize: 16, fontFamily: 'DMSans-Regular', color: theme.colors.text }}
              />
              {query.length > 0 && (
                <Pressable onPress={() => setQuery('')}>
                  <Icon icon={X} size="sm" color="textSecondary" />
                </Pressable>
              )}
            </View>
            <Pressable onPress={onClose} hitSlop={12} style={{ paddingLeft: theme.spacing.xs }}>
              <ThemedText variant="link" color="textSecondary">Cancel</ThemedText>
            </Pressable>
          </Row>
        </View>

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: theme.spacing.lg }}>
          {query.length === 0 ? (
            <Stack gap="xl">
              {history.length > 0 && (
                <Stack gap="md">
                  <Row justify="space-between" align="center">
                    <ThemedText variant="smallStrong" color="textSecondary" style={{ letterSpacing: 0.5, textTransform: 'uppercase' }}>
                      Recent Searches
                    </ThemedText>
                    <Pressable onPress={() => setHistory([])}>
                      <ThemedText variant="smallStrong" color="primary">CLEAR ALL</ThemedText>
                    </Pressable>
                  </Row>
                  <Stack gap="none">
                    {history.map((term, i) => (
                      <Pressable key={i} onPress={() => onSearch(term)} style={{ paddingVertical: theme.spacing.md }}>
                        <Row align="center" justify="space-between">
                          <Row align="center" gap="md">
                            <Icon icon={Clock} size="sm" color="textSecondary" style={{ opacity: 0.8 }} />
                            <ThemedText variant="body" color="textSecondary" style={{ fontWeight: '400', opacity: 0.9 }}>{term}</ThemedText>
                          </Row>
                          <Pressable 
                            onPress={() => setHistory(h => h.filter((_, idx) => idx !== i))}
                            hitSlop={8}
                          >
                            <Icon icon={X} size="sm" color="textSecondary" style={{ opacity: 0.6 }} />
                          </Pressable>
                        </Row>
                      </Pressable>
                    ))}
                  </Stack>
                </Stack>
              )}

              <Stack gap="md">
                <Row align="center" gap="xs">
                  <Icon icon={Tag} size="sm" color="primary" />
                  <ThemedText variant="smallStrong" color="textSecondary" style={{ letterSpacing: 0.5, textTransform: 'uppercase' }}>
                    Trending in Groceries
                  </ThemedText>
                </Row>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
                  {MOCK_TRENDING.map((item) => (
                    <Pressable key={item.name} onPress={() => onTrendingTap(item.name)} style={{ paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, backgroundColor: theme.colors.surface, borderRadius: theme.radii.pill, borderWidth: 1, borderColor: theme.colors.border }}>
                      <ThemedText variant="bodyStrong">
                        {item.isHot ? '🔥 ' : ''}{item.name}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              </Stack>
            </Stack>
          ) : (
            <Stack gap="md">
              <Pressable onPress={() => onSearch(query)} style={{ paddingVertical: theme.spacing.md }}>
                <Row align="center" gap="md">
                  <Icon icon={Search} size="sm" color="primary" />
                  <ThemedText variant="bodyStrong">Search for "{query}"</ThemedText>
                </Row>
              </Pressable>
            </Stack>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
