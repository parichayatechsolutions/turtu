import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Moon, ChevronRight, X } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { CustomSwitch } from '@/features/featuregrowth/pushpreferences/Components/CustomSwitch';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { toggleQuietHours, setQuietHoursTime } from '@/features/featuregrowth/Store/PushPreferencesSlice';

interface QuietHoursCardProps {
  masterEnabled: boolean;
}

function padTwoDigit(n: number) {
  return n.toString().padStart(2, '0');
}

function formatTime(hh: number, mm: number) {
  const h = hh % 12 === 0 ? 12 : hh % 12;
  const ampm = hh < 12 ? 'AM' : 'PM';
  return `${h}:${padTwoDigit(mm)} ${ampm}`;
}

export function QuietHoursCard({ masterEnabled }: QuietHoursCardProps) {
  const theme = useTheme();
  const toast = useToast();
  const dispatch = useDispatch();

  const { enabled, startHH, startMM, endHH, endMM } = useSelector(
    (state: RootState) => state.pushPreferences.quietHours
  );

  const [showSheet, setShowSheet] = useState(false);
  const [editing, setEditing] = useState<'start' | 'end'>('start');
  const [sheetHH, setSheetHH] = useState(22);
  const [sheetMM, setSheetMM] = useState(0);

  const openSheet = (which: 'start' | 'end') => {
    setEditing(which);
    setSheetHH(which === 'start' ? startHH : endHH);
    setSheetMM(which === 'start' ? startMM : endMM);
    setShowSheet(true);
  };

  const saveSheet = () => {
    dispatch(setQuietHoursTime({ type: editing, hh: sheetHH, mm: sheetMM }));
    setShowSheet(false);
    const nextStartHH = editing === 'start' ? sheetHH : startHH;
    const nextStartMM = editing === 'start' ? sheetMM : startMM;
    const nextEndHH = editing === 'end' ? sheetHH : endHH;
    const nextEndMM = editing === 'end' ? sheetMM : endMM;
    toast.show(`Quiet hours updated · ${formatTime(nextStartHH, nextStartMM)} – ${formatTime(nextEndHH, nextEndMM)}`, 'success');
  };

  const handleToggle = () => {
    dispatch(toggleQuietHours());
    toast.show(enabled ? 'Quiet hours disabled' : 'Quiet hours enabled', enabled ? 'info' : 'success');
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
        <View style={styles.topRow}>
          <View style={[styles.qhIcon, { backgroundColor: theme.palette.midnight }]}>
            <Moon size={18} color={theme.palette.amber} />
          </View>
          <View style={styles.info}>
            <ThemedText variant="bodySmallStrong" color="text">Don't disturb me</ThemedText>
            {enabled ? (
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                <ThemedText variant="microStrong" color="text">
                  {formatTime(startHH, startMM)} – {formatTime(endHH, endMM)}
                </ThemedText>
                {' '}· Critical security alerts still sent
              </ThemedText>
            ) : (
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                No quiet hours · You'll receive pings any time of day
              </ThemedText>
            )}
          </View>
          <CustomSwitch
            value={enabled}
            onValueChange={handleToggle}
          />
        </View>

        {enabled && (
          <View style={[styles.timesRow, { borderTopColor: theme.colors.border }]}>
            <TouchableOpacity
              onPress={() => openSheet('start')}
              style={[styles.timeCell, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
            >
              <ThemedText variant="micro" color="textSecondary" style={styles.timeLabel}>FROM</ThemedText>
              <ThemedText style={[styles.timeValue, { color: theme.colors.text }]}>
                {padTwoDigit(startHH)}:{padTwoDigit(startMM)}
              </ThemedText>
            </TouchableOpacity>
            <ThemedText variant="bodySmallStrong" color="textSecondary" style={{ marginHorizontal: 8 }}>→</ThemedText>
            <TouchableOpacity
              onPress={() => openSheet('end')}
              style={[styles.timeCell, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
            >
              <ThemedText variant="micro" color="textSecondary" style={styles.timeLabel}>UNTIL</ThemedText>
              <ThemedText style={[styles.timeValue, { color: theme.colors.text }]}>
                {padTwoDigit(endHH)}:{padTwoDigit(endMM)}
              </ThemedText>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Time picker sheet */}
      <Modal visible={showSheet} transparent animationType="slide" onRequestClose={() => setShowSheet(false)}>
        <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
          <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.handle} />
            <View style={styles.sheetContent}>
              <View style={styles.sheetHeader}>
                <View>
                  <ThemedText variant="h3" color="text">
                    {editing === 'start' ? 'Quiet starts at' : 'Quiet ends at'}
                  </ThemedText>
                  <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>No pings between these times</ThemedText>
                </View>
                <TouchableOpacity onPress={() => setShowSheet(false)} style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
                  <X size={14} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={[styles.timePicker, { backgroundColor: theme.colors.surfaceMuted }]}>
                <View style={styles.wheelCol}>
                  <TouchableOpacity onPress={() => setSheetHH((v) => (v + 1) % 24)} style={[styles.wheelBtn, { borderColor: theme.colors.border }]}>
                    <ThemedText variant="micro" color="text">▲</ThemedText>
                  </TouchableOpacity>
                  <ThemedText variant="h2" color="text" style={styles.wheelDisplay}>{padTwoDigit(sheetHH)}</ThemedText>
                  <TouchableOpacity onPress={() => setSheetHH((v) => (v - 1 + 24) % 24)} style={[styles.wheelBtn, { borderColor: theme.colors.border }]}>
                    <ThemedText variant="micro" color="text">▼</ThemedText>
                  </TouchableOpacity>
                  <ThemedText variant="micro" color="textSecondary" style={styles.wheelLabel}>HOUR</ThemedText>
                </View>
                <ThemedText variant="h2" color="textSecondary" style={{ marginTop: 36 }}>:</ThemedText>
                <View style={styles.wheelCol}>
                  <TouchableOpacity onPress={() => setSheetMM((v) => (v + 5) % 60)} style={[styles.wheelBtn, { borderColor: theme.colors.border }]}>
                    <ThemedText variant="micro" color="text">▲</ThemedText>
                  </TouchableOpacity>
                  <ThemedText variant="h2" color="text" style={styles.wheelDisplay}>{padTwoDigit(sheetMM)}</ThemedText>
                  <TouchableOpacity onPress={() => setSheetMM((v) => (v - 5 + 60) % 60)} style={[styles.wheelBtn, { borderColor: theme.colors.border }]}>
                    <ThemedText variant="micro" color="text">▼</ThemedText>
                  </TouchableOpacity>
                  <ThemedText variant="micro" color="textSecondary" style={styles.wheelLabel}>MINUTE</ThemedText>
                </View>
              </View>

              <ThemedText variant="micro" color="textSecondary" style={styles.sheetNote}>
                Critical security alerts (logins, payment changes) <ThemedText variant="microStrong" color="text">always</ThemedText> override quiet hours.
              </ThemedText>

              <View style={styles.sheetActions}>
                <TouchableOpacity onPress={() => setShowSheet(false)} style={[styles.sheetBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
                  <ThemedText variant="smallStrong" color="text">CANCEL</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity onPress={saveSheet} style={[styles.sheetBtn, { backgroundColor: theme.palette.midnight }]}>
                  <ThemedText variant="smallStrong" style={{ color: theme.palette.white }}>SAVE TIME</ThemedText>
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
  card: { marginHorizontal: 16, borderRadius: 16, padding: 14, marginBottom: 14 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qhIcon: { width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  info: { flex: 1 },
  timesRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderStyle: 'dashed' as const },
  timeCell: { flex: 1, borderRadius: 10, padding: 10, borderWidth: 1.5 },
  timeLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 4 },
  timeValue: { fontFamily: 'JetBrainsMono_700Bold', fontSize: 15, letterSpacing: 0.4 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 32 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: '#E1E4EC', marginTop: 12, alignSelf: 'center' },
  sheetContent: { padding: 20 },
  sheetHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  timePicker: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12, borderRadius: 14, padding: 16, marginBottom: 12 },
  wheelCol: { flex: 1, alignItems: 'center' },
  wheelBtn: { width: 32, height: 32, borderRadius: 8, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', marginVertical: 4 },
  wheelDisplay: { lineHeight: 40, letterSpacing: 0.02, fontFamily: 'JetBrainsMono_700Bold' },
  wheelLabel: { marginTop: 4, letterSpacing: 0.06, textTransform: 'uppercase' },
  sheetNote: { textAlign: 'center', lineHeight: 16, marginBottom: 16 },
  sheetActions: { flexDirection: 'row', gap: 8 },
  sheetBtn: { flex: 1, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
});
