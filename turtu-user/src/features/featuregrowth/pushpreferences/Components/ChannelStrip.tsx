import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Modal } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Bell, Mail, MessageSquare, Check, AlertCircle, X } from '@/icons';
import { useToast } from '@/components/ui/toast';

// WhatsApp SVG logo — not in lucide, so we inline it via react-native-svg
export function WaIcon({ size = 16, color = 'white' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </Svg>
  );
}

// Per-channel icon renderer
function ChannelIcon({ id, size = 14, color = 'white' }: { id: string; size?: number; color?: string }) {
  if (id === 'push')  return <Bell size={size} color={color} />;
  if (id === 'email') return <Mail size={size} color={color} />;
  if (id === 'sms')   return <MessageSquare size={size} color={color} />;
  if (id === 'wa')    return <WaIcon size={size} color={color} />;
  return null;
}

const CHANNELS = [
  { id: 'push',  label: 'Push',      statusLabel: 'ON',       verified: true,  iconBg: '#33617E', toast: '✓ Push verified' },
  { id: 'email', label: 'Email',     statusLabel: 'VERIFIED', verified: true,  iconBg: '#DE980D', toast: '✓ Email · arjun.sharma@gmail.com verified' },
  { id: 'sms',   label: 'SMS',       statusLabel: 'VERIFIED', verified: true,  iconBg: '#6E5BC5', toast: '✓ SMS +91 9876543210 verified' },
  { id: 'wa',    label: 'WhatsApp',  statusLabel: 'VERIFY',   verified: false, iconBg: '#25D366', toast: '' },
];

interface ChannelStripProps {
  masterEnabled: boolean;
}

export function ChannelStrip({ masterEnabled }: ChannelStripProps) {
  const theme = useTheme();
  const toast = useToast();
  const [showWaSheet, setShowWaSheet] = useState(false);
  const [waSent, setWaSent] = useState(false);

  const handleTilePress = (ch: typeof CHANNELS[number]) => {
    if (ch.id === 'wa') { setShowWaSheet(true); return; }
    if (ch.toast) toast.show(ch.toast, 'success');
  };

  const handleSendCode = () => {
    setWaSent(true);
    setTimeout(() => {
      setShowWaSheet(false);
      setWaSent(false);
    }, 1400);
  };

  return (
    <>
      <View
        style={[
          styles.card,
          { backgroundColor: theme.colors.surface, ...theme.shadows.card, opacity: masterEnabled ? 1 : 0.55 },
        ]}
        pointerEvents={masterEnabled ? 'auto' : 'none'}
      >
        <View style={styles.row}>
          {CHANNELS.map((ch, idx) => (
            <TouchableOpacity
              key={ch.id}
              onPress={() => handleTilePress(ch)}
              activeOpacity={0.7}
              style={[
                styles.tile,
                idx > 0 && { borderLeftWidth: 1, borderLeftColor: theme.colors.border },
              ]}
            >
              {/* Icon box */}
              <View style={[styles.iconWrap, { backgroundColor: ch.iconBg }]}>
                <ChannelIcon
                  id={ch.id}
                  size={14}
                  color={ch.id === 'email' ? theme.palette.midnight : theme.palette.white}
                />
                {/* Verified/unverified badge */}
                <View style={[
                  styles.badge,
                  { backgroundColor: ch.verified ? theme.palette.forest : theme.palette.gold },
                ]}>
                  {ch.verified
                    ? <Check size={6} color={theme.palette.white} strokeWidth={3.5} />
                    : <AlertCircle size={6} color={theme.palette.midnight} strokeWidth={3.5} />
                  }
                </View>
              </View>

              <ThemedText variant="microStrong" color="text" style={styles.tileLabel}>
                {ch.label}
              </ThemedText>
              <ThemedText
                variant="micro"
                style={[
                  styles.tileStatus,
                  { color: ch.verified ? theme.colors.success : theme.palette.gold },
                ]}
              >
                {ch.statusLabel}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── WhatsApp verification bottom sheet ── */}
      <Modal
        visible={showWaSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowWaSheet(false)}
      >
        <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
          <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
            {/* Drag handle */}
            <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

            <View style={styles.sheetInner}>
              {/* Header */}
              <View style={styles.sheetHeader}>
                <View style={{ flex: 1 }}>
                  <ThemedText variant="h3" color="text">Connect WhatsApp</ThemedText>
                  <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                    Get order updates on your favourite chat app
                  </ThemedText>
                </View>
                <TouchableOpacity
                  onPress={() => setShowWaSheet(false)}
                  style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
                >
                  <X size={14} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* Green WA hero banner */}
              <View style={styles.waHero}>
                <View style={styles.waIconCircle}>
                  <WaIcon size={34} color="white" />
                </View>
                <ThemedText style={styles.waPhone}>+91 9876543210</ThemedText>
                <ThemedText style={styles.waSub}>
                  Tap below · we'll send a verification code
                </ThemedText>
              </View>

              {/* Step 1 — done */}
              <View style={[styles.step, { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingBottom: 12 }]}>
                <View style={[styles.stepNum, { backgroundColor: theme.palette.forest, borderColor: theme.palette.forest }]}>
                  <Check size={11} color="white" strokeWidth={3} />
                </View>
                <ThemedText variant="micro" style={[styles.stepText, { color: theme.colors.textSecondary }]}>
                  Phone number on file ·{' '}
                  <ThemedText variant="microStrong" color="textSecondary">+91 9876543210</ThemedText>
                </ThemedText>
              </View>

              {/* Step 2 */}
              <View style={[styles.step, { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingVertical: 12 }]}>
                <View style={[styles.stepNum, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                  <ThemedText variant="microStrong" color="text" style={{ fontSize: 11 }}>2</ThemedText>
                </View>
                <ThemedText variant="micro" color="text" style={styles.stepText}>
                  Open <ThemedText variant="microStrong" color="text">WhatsApp</ThemedText> · we'll send a 6-digit code from{' '}
                  <ThemedText variant="microStrong" color="text">+91 80 4467 9200</ThemedText>
                </ThemedText>
              </View>

              {/* Step 3 */}
              <View style={[styles.step, { paddingTop: 12, marginBottom: 16 }]}>
                <View style={[styles.stepNum, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                  <ThemedText variant="microStrong" color="text" style={{ fontSize: 11 }}>3</ThemedText>
                </View>
                <ThemedText variant="micro" color="text" style={styles.stepText}>
                  Reply with the code in the chat · all done!
                </ThemedText>
              </View>

              {/* Action buttons */}
              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={() => setShowWaSheet(false)}
                  style={[styles.actionBtn, { backgroundColor: theme.colors.surfaceMuted, flex: 1 }]}
                >
                  <ThemedText variant="smallStrong" color="text">CANCEL</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSendCode}
                  activeOpacity={0.85}
                  style={[styles.actionBtn, styles.waSendBtn, { flex: 1.4 }]}
                >
                  <WaIcon size={14} color="white" />
                  <ThemedText variant="smallStrong" style={{ color: 'white', marginLeft: 6 }}>
                    {waSent ? 'SENT ✓' : 'SEND CODE'}
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // Strip card
  card: { marginHorizontal: 16, borderRadius: 16, padding: 12, marginBottom: 14 },
  row: { flexDirection: 'row' },
  tile: { flex: 1, alignItems: 'center', paddingVertical: 8, paddingHorizontal: 4 },
  iconWrap: { width: 36, height: 36, borderRadius: 11, justifyContent: 'center', alignItems: 'center', marginBottom: 6, position: 'relative' },
  badge: { position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: 7, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'white' },
  tileLabel: { fontSize: 11, textAlign: 'center', lineHeight: 14 },
  tileStatus: { fontSize: 9, fontWeight: '700', letterSpacing: 0.04, textTransform: 'uppercase', marginTop: 2 },

  // Sheet overlay + panel
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 34 },
  handle: { width: 36, height: 4, borderRadius: 2, marginTop: 12, alignSelf: 'center' },
  sheetInner: { padding: 20 },
  sheetHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },

  // WA hero
  waHero: {
    backgroundColor: '#25D366', borderRadius: 14, padding: 18,
    alignItems: 'center', marginBottom: 14,
    shadowColor: '#25D366', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 14, elevation: 6,
  },
  waIconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  waPhone: { color: 'white', fontSize: 17, fontWeight: '700', marginTop: 8, letterSpacing: -0.2 },
  waSub: { color: 'rgba(255,255,255,0.9)', fontSize: 11.5, fontWeight: '600', marginTop: 4, textAlign: 'center' },

  // Steps
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stepNum: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, justifyContent: 'center', alignItems: 'center', flexShrink: 0, marginTop: 1 },
  stepText: { flex: 1, lineHeight: 18, paddingTop: 2, fontWeight: '600', fontSize: 12 },

  // Actions
  actions: { flexDirection: 'row', gap: 8 },
  actionBtn: { height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', flexDirection: 'row' },
  waSendBtn: {
    backgroundColor: '#25D366',
    shadowColor: '#25D366', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 4,
  },
});
