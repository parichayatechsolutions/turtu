import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search } from '@/icons';
import { useTheme } from '@/theme';

type EmptyCategoryViewProps = {
  categoryName: string;
  activeRadius: number;
  onExpandRadius: (radius: number) => void;
  onNotifyMe: () => void;
  isNotified: boolean;
};

export function EmptyCategoryView({ categoryName, activeRadius, onExpandRadius, onNotifyMe, isNotified }: EmptyCategoryViewProps) {
  const theme = useTheme();
  const [isNotifying, setIsNotifying] = useState(false);

  const handleNotify = () => {
    setIsNotifying(true);
    setTimeout(() => {
      onNotifyMe();
      setIsNotifying(false);
    }, 1000);
  };

  const getNextRadius = (r: number) => {
    if (r === 1) return 3;
    if (r === 3) return 5;
    return 7;
  };
  const nextRadius = getNextRadius(activeRadius);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
        <Icon icon={Search} size="lg" color="textSecondary" />
      </View>
      
      <ThemedText variant="h2" style={styles.title}>
        No <ThemedText style={{ color: theme.colors.primary, fontFamily: theme.fontFamilies.displayItalic, fontSize: 20 }}>{categoryName}</ThemedText> stores within {activeRadius} km
      </ThemedText>
      
      <ThemedText variant="body" color="textSecondary" style={styles.desc}>
        {activeRadius < 7 ? (
          <>Try <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>expanding your radius</ThemedText> or browse a similar category.</>
        ) : (
          <>Try browsing a similar category.</>
        )}
        {' '}We'll let you know when new stores open up nearby.
      </ThemedText>
      
      <Row gap="sm" style={styles.actions}>
        <TouchableOpacity 
          activeOpacity={0.8} 
          onPress={!isNotified && !isNotifying ? handleNotify : undefined} 
          style={[styles.btn, styles.secondaryBtn, { borderColor: theme.colors.border }]}
        >
          <ThemedText variant="bodyStrong" color="text">
            {isNotifying ? 'NOTIFYING...' : 'NOTIFY ME'}
          </ThemedText>
        </TouchableOpacity>
        
        {activeRadius < 7 && (
          <TouchableOpacity 
            activeOpacity={0.8} 
            onPress={() => onExpandRadius(nextRadius)} 
            style={[styles.btn, styles.primaryBtn, { backgroundColor: theme.colors.text, shadowColor: theme.colors.text }]}
          >
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>
              EXPAND TO {nextRadius} KM
            </ThemedText>
          </TouchableOpacity>
        )}
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    textAlign: 'center',
    marginBottom: 6,
  },
  desc: {
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  actions: {
    width: '100%',
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtn: {
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  primaryBtn: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
});
