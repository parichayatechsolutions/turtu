import { useState } from 'react';
import { Modal, TouchableOpacity, StyleSheet, View, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search, Clock, TrendingUp, Store, ArrowUpRight, X } from '@/icons';
import { useTheme } from '@/theme';
import type { RecentSearch, TrendingSearch } from '../../types';
import { SearchEmptyScreen } from '@/features/empty-states';

type SearchOverlayProps = {
  visible: boolean;
  query: string;
  onChangeQuery: (q: string) => void;
  onClose: () => void;
  recentSearches: RecentSearch[];
  trendingSearches: TrendingSearch[];
  onClearRecentSearches?: () => void;
  onSubmitQuery?: (q: any) => void;
  /** Overrides the default TextInput placeholder */
  placeholder?: string;
  /** Overrides the default trending section title */
  trendingTitle?: string;
  searchResults?: any[];
  isSearching?: boolean;
  onRemoveRecentSearch?: (item: any) => void;
};

export function SearchOverlay({ visible, query, onChangeQuery, onClose, recentSearches, trendingSearches, onClearRecentSearches, onSubmitQuery, placeholder = 'Search stores or items...', trendingTitle = 'TRENDING NEAR YOU', searchResults, isSearching, onRemoveRecentSearch }: SearchOverlayProps) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        <Row align="center" gap="sm" style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <View style={[
            styles.searchWrap, 
            isFocused 
              ? { backgroundColor: theme.colors.surface, borderColor: theme.colors.primary }
              : { backgroundColor: theme.colors.surfaceMuted, borderColor: 'transparent' }
          ]}>
            <Icon icon={Search} size={18} color={isFocused ? 'primary' : 'textSecondary'} />
            <TextInput
              autoFocus
              value={query}
              onChangeText={onChangeQuery}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onSubmitEditing={() => onSubmitQuery && onSubmitQuery(query)}
              returnKeyType="search"
              placeholder={placeholder}
              placeholderTextColor={theme.colors.textMuted}
              style={[styles.input, { color: theme.colors.text }]}
            />
          </View>
          <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
            <ThemedText style={{ fontSize: 14, fontWeight: '600', color: theme.colors.textSecondary }}>Cancel</ThemedText>
          </TouchableOpacity>
        </Row>

        <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
          {!query && recentSearches.length > 0 && (
            <View style={styles.section}>
              <Row align="center" justify="space-between" style={{ marginTop: 16, marginBottom: 8 }}>
                <ThemedText style={[styles.sectionTitle, { color: theme.colors.textSecondary, marginTop: 0, marginBottom: 0 }]}>
                  RECENT SEARCHES
                </ThemedText>
                {onClearRecentSearches && (
                  <TouchableOpacity onPress={onClearRecentSearches} activeOpacity={0.7} style={{ paddingHorizontal: 4 }}>
                    <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.primary, letterSpacing: 0.8 }}>
                      CLEAR ALL
                    </ThemedText>
                  </TouchableOpacity>
                )}
              </Row>
              <View>
                {recentSearches.map(item => (
                  <TouchableOpacity 
                    key={item.id} 
                    style={styles.row}
                    onPress={() => onSubmitQuery?.(item)}
                  >
                    <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
                      <Icon icon={Clock} size={16} color="textSecondary" />
                    </View>
                    <Stack gap="xs" style={styles.flex1}>
                      <ThemedText style={styles.rowTitle}>{item.query}</ThemedText>
                      {item.matchCount && (
                        <ThemedText style={[styles.rowSub, { color: theme.colors.textSecondary }]}>
                          {item.matchCount} stores match {item.distance ? ` · ${item.distance}` : ''}
                        </ThemedText>
                      )}
                    </Stack>
                    <TouchableOpacity 
                      style={{ padding: 8, marginLeft: 'auto', marginRight: -8 }}
                      onPress={(e) => {
                        e.stopPropagation();
                        onRemoveRecentSearch?.(item);
                      }}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Icon icon={X} size={14} color="textMuted" />
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {!query && trendingSearches.length > 0 && (
            <View style={styles.section}>
              <ThemedText style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                {trendingTitle}
              </ThemedText>
              <View>
                {trendingSearches.map(item => (
                  <TouchableOpacity 
                    key={item.id} 
                    style={styles.row}
                    onPress={() => onSubmitQuery?.(item)}
                  >
                    <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
                      <Icon icon={item.type === 'store' ? Store : TrendingUp} size={16} color="primary" />
                    </View>
                    <Stack gap="xs" style={styles.flex1}>
                      <ThemedText style={styles.rowTitle}>
                        {item.query}
                        {item.trendPercentage ? <ThemedText style={{ fontSize: 11, color: theme.colors.success }}>  +{item.trendPercentage}%</ThemedText> : null}
                      </ThemedText>
                      {item.subtitle && (
                        <ThemedText style={[styles.rowSub, { color: theme.colors.textSecondary }]}>
                          {item.subtitle}
                        </ThemedText>
                      )}
                    </Stack>
                    <Icon icon={ArrowUpRight} size={14} color="textMuted" style={{ marginLeft: 'auto' }} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {!!query && (
            <View style={styles.section}>
              <ThemedText style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                SEARCH RESULTS
              </ThemedText>
              <View>
                {(() => {
                  if (searchResults !== undefined) {
                    if (isSearching) {
                      return <ThemedText style={{ paddingVertical: 12, color: theme.colors.textSecondary }}>Searching...</ThemedText>;
                    }
                    if (searchResults.length === 0) {
                      return (
                        <SearchEmptyScreen
                          query={query}
                          onClearSearch={() => onChangeQuery('')}
                          onSearchTerm={onChangeQuery}
                        />
                      );
                    }
                    return searchResults.map((item: any) => (
                      <TouchableOpacity 
                        key={item.id} 
                        style={styles.row}
                        onPress={() => onSubmitQuery?.(item)}
                      >
                        <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
                          <Icon icon={item.type === 'item' ? Search : Store} size={16} color="textSecondary" />
                        </View>
                        <Stack gap="xs" style={styles.flex1}>
                          <ThemedText style={styles.rowTitle}>{item.query}</ThemedText>
                          {item.subtitle && (
                            <ThemedText style={[styles.rowSub, { color: theme.colors.textSecondary }]}>
                              {item.subtitle}
                            </ThemedText>
                          )}
                        </Stack>
                        <Icon icon={ArrowUpRight} size={14} color="textMuted" style={{ marginLeft: 'auto' }} />
                      </TouchableOpacity>
                    ));
                  }
                  
                  const allItems = [...recentSearches, ...trendingSearches];
                  const uniqueItems = Array.from(new Map(allItems.map(item => [item.query, item])).values());
                  const results = uniqueItems.filter(item => item.query.toLowerCase().includes(query.toLowerCase()));
                  
                  if (results.length === 0) {
                    return (
                      <SearchEmptyScreen
                        query={query}
                        onClearSearch={() => onChangeQuery('')}
                        onSearchTerm={onChangeQuery}
                      />
                    );
                  }
                  
                  return results.map((item: any) => (
                    <TouchableOpacity 
                      key={item.id} 
                      style={styles.row}
                      onPress={() => onSubmitQuery?.(item)}
                    >
                      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
                        <Icon icon={Search} size={16} color="textSecondary" />
                      </View>
                      <Stack gap="xs" style={styles.flex1}>
                        <ThemedText style={styles.rowTitle}>{item.query}</ThemedText>
                        {(item.subtitle || item.matchCount) && (
                          <ThemedText style={[styles.rowSub, { color: theme.colors.textSecondary }]}>
                            {item.subtitle || `${item.matchCount} stores match`}
                          </ThemedText>
                        )}
                      </Stack>
                      <Icon icon={ArrowUpRight} size={14} color="textMuted" style={{ marginLeft: 'auto' }} />
                    </TouchableOpacity>
                  ));
                })()}
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  searchWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    fontFamily: 'DMSans-Medium',
  },
  cancelBtn: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 6,
    borderBottomWidth: 0,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  rowSub: {
    fontSize: 12,
  },
  flex1: {
    flex: 1,
  },
});
