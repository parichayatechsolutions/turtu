import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Bell, Mail, MessageSquare, Shield, Check } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { toggleMatrixCell, MatrixState, MatrixToggle } from '@/features/featuregrowth/Store/PushPreferencesSlice';
import { WaIcon } from '@/features/featuregrowth/pushpreferences/Components/ChannelStrip';

interface MatrixCardProps {
  masterEnabled: boolean;
  onRequiredPress: () => void;
}

const ROWS: {
  key: keyof MatrixState;
  emoji: string;
  name: string;
  sub: string;
  required?: boolean;
  emojiBg: string[];
}[] = [
  { key: 'orders', emoji: '📦', name: 'Order updates', sub: 'Tracking, delivery, etc.', emojiBg: ['#33617E', '#001D2F'] },
  { key: 'offers', emoji: '🎁', name: 'Offers & promotions', sub: 'Discounts, deals, flash sales', emojiBg: ['#FFC01F', '#DE980D'] },
  { key: 'wallet', emoji: '💰', name: 'Wallet & rewards', sub: 'Coin earnings, refunds, payouts', emojiBg: ['#008D67', '#306B30'] },
  { key: 'news', emoji: '🆕', name: 'News & features', sub: 'Product updates, partner stores', emojiBg: ['#C2B5F4', '#6E5BC5'] },
  { key: 'security', emoji: '🛡', name: 'Account & security', sub: 'Logins, payment changes, OTPs', required: true, emojiBg: ['#92CAAF', '#008D67'] },
];

const CHANNELS: { key: 'push' | 'email' | 'sms' | 'wa'; label: string }[] = [
  { key: 'push', label: 'Push' },
  { key: 'email', label: 'Email' },
  { key: 'sms', label: 'SMS' },
  { key: 'wa', label: 'WA' },
];

const initialState: MatrixState = {
  orders:   { push: { on: true }, email: { on: true }, sms: { on: true }, wa: { on: false } },
  offers:   { push: { on: true }, email: { on: false }, sms: { on: false }, wa: { on: false } },
  wallet:   { push: { on: true }, email: { on: true }, sms: { on: false }, wa: { on: false } },
  news:     { push: { on: false }, email: { on: true }, sms: { on: false }, wa: { on: false } },
  security: { push: { on: true, required: true }, email: { on: true, required: true }, sms: { on: true, required: true }, wa: { on: false } },
};

function MiniToggle({ on, required, onToggle }: { on: boolean; required?: boolean; onToggle: () => void }) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={required ? 0.9 : 0.7}
      style={[
        styles.miniToggle,
        {
          backgroundColor: on
            ? (required ? theme.colors.successSurface : theme.palette.forest)
            : theme.colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.miniThumb,
          {
            backgroundColor: theme.palette.white,
            transform: [{ translateX: on ? 14 : 0 }],
          },
        ]}
      />
    </TouchableOpacity>
  );
}

export function MatrixCard({ masterEnabled, onRequiredPress }: MatrixCardProps) {
  const theme = useTheme();
  const toast = useToast();
  const dispatch = useDispatch();
  const matrix = useSelector((state: RootState) => state.pushPreferences.matrix);

  const toggle = (rowKey: keyof MatrixState, colKey: 'push' | 'email' | 'sms' | 'wa') => {
    const cell = matrix[rowKey][colKey];
    if (cell.required) { onRequiredPress(); return; }

    dispatch(toggleMatrixCell({ rowKey, colKey }));

    const rowName = ROWS.find((r) => r.key === rowKey)?.name || rowKey;
    const channelName = CHANNELS.find((c) => c.key === colKey)?.label || colKey;
    const isNewOn = !cell.on;

    toast.show(
      isNewOn ? `✓ ${rowName} ${channelName} enabled` : `✕ ${rowName} ${channelName} disabled`,
      isNewOn ? 'success' : 'warning'
    );
  };

  const iconBgColors: Record<string, string> = {
    push: theme.palette.steel,
    email: theme.palette.gold,
    sms: '#6E5BC5',
    wa: theme.palette.whatsapp,
  };
  const ChannelIcons: Record<string, typeof Bell> = { push: Bell, email: Mail, sms: MessageSquare, wa: MessageSquare };

  return (
    <View
      style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card, opacity: masterEnabled ? 1 : 0.55 }]}
      pointerEvents={masterEnabled ? 'auto' : 'none'}
    >
      {/* Header row */}
      <View style={[styles.headerRow, { backgroundColor: theme.colors.surfaceMuted, borderBottomColor: theme.colors.border }]}>
        <View style={styles.catCell}>
          <ThemedText variant="micro" color="textSecondary" style={styles.headerLabel}>CATEGORY</ThemedText>
        </View>
        {CHANNELS.map((ch) => {
          const Icon = ChannelIcons[ch.key];
          return (
            <View key={ch.key} style={styles.colCell}>
              <View style={[styles.chIcon, { backgroundColor: iconBgColors[ch.key] }]}>
                {ch.key === 'wa' ? (
                  <WaIcon size={12} color="white" />
                ) : (
                  <Icon size={10} color={ch.key === 'email' ? theme.palette.midnight : theme.palette.white} />
                )}
              </View>
              <ThemedText variant="micro" color="textSecondary" style={styles.headerLabel}>{ch.label}</ThemedText>
            </View>
          );
        })}
      </View>

      {/* Data rows */}
      {ROWS.map((row, idx) => (
        <View
          key={row.key}
          style={[
            styles.dataRow,
            idx > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border },
            row.required && { backgroundColor: `${theme.palette.frost}40` },
          ]}
        >
          <View style={styles.catCell}>
            <View style={styles.catInfo}>
              <View style={[styles.emojiBox, { backgroundColor: row.emojiBg[0] }]}>
                <ThemedText style={styles.emojiText}>{row.emoji}</ThemedText>
              </View>
              <View style={styles.catText}>
                <ThemedText variant="microStrong" color="text">{row.name}</ThemedText>
                <ThemedText variant="micro" color="textSecondary" style={{ lineHeight: 12 }}>{row.sub}</ThemedText>
                {row.required && (
                  <View style={[styles.requiredPill, { backgroundColor: theme.colors.successSurface }]}>
                    <ThemedText variant="micro" style={{ color: theme.palette.pine, fontSize: 8, fontWeight: '700' }}>ALWAYS ON</ThemedText>
                  </View>
                )}
              </View>
            </View>
          </View>
          {CHANNELS.map((ch) => (
            <View key={ch.key} style={styles.colCell}>
              <MiniToggle
                on={matrix[row.key][ch.key].on}
                required={matrix[row.key][ch.key].required}
                onToggle={() => toggle(row.key, ch.key)}
              />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, borderRadius: 16, overflow: 'hidden', marginBottom: 14 },
  headerRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 8,
    borderBottomWidth: 1,
  },
  headerLabel: { fontSize: 8.5, fontWeight: '700', letterSpacing: 0.06, textTransform: 'uppercase', textAlign: 'center', marginTop: 2 },
  catCell: { flex: 1.6, justifyContent: 'flex-start' },
  colCell: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  chIcon: { width: 22, height: 22, borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
  dataRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  catInfo: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingRight: 4 },
  emojiBox: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  emojiText: { fontSize: 14 },
  catText: { flex: 1 },
  requiredPill: { borderRadius: 4, paddingHorizontal: 5, paddingVertical: 1, marginTop: 3, alignSelf: 'flex-start' },
  miniToggle: {
    width: 34, height: 20, borderRadius: 100,
    justifyContent: 'center', paddingHorizontal: 2,
  },
  miniThumb: {
    width: 16, height: 16, borderRadius: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(0, 29, 47, 0.12)',
  },
});
