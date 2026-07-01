import { useState } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
  TouchableWithoutFeedback,
  Share,
} from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { X, Clock, AlertTriangle, FileText, Check, Star } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectEarned, selectPending, selectFriends } from '@/features/featuregrowth/Store/Selectors';
import { SHARE_MESSAGE } from './ShareCard';

interface ModalsAndSheetsProps {
  activeSheet: 'wa' | 'earn' | 'mega' | 'report' | null;
  onClose: () => void;
  onOpenWhatsApp: () => void;
  onReportSubmit: (text: string) => void;
}

export function ModalsAndSheets({
  activeSheet,
  onClose,
  onOpenWhatsApp,
  onReportSubmit,
}: ModalsAndSheetsProps) {
  const theme = useTheme();
  const earned = useAppSelector(selectEarned);
  const pending = useAppSelector(selectPending);
  const friends = useAppSelector(selectFriends);

  const [reportText, setReportText] = useState('');

  // Joined friends count for Mega Bonus
  const joinedCount = friends.filter((f) => f.status !== 'invited').length;
  const targetCount = 6;
  const progressPercent = Math.min((joinedCount / targetCount) * 100, 100);
  const remaining = Math.max(targetCount - joinedCount, 0);

  const handleWASend = () => {
    onClose();
    Share.share({ message: SHARE_MESSAGE });
  };

  const handleReportSubmitPress = () => {
    onReportSubmit(reportText);
    setReportText('');
  };

  return (
    <>
      {/* ── WhatsApp share sheet ── */}
      <Modal
        visible={activeSheet === 'wa'}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.sheetOverlay} />
        </TouchableWithoutFeedback>
        <View
          style={[styles.sheet, { backgroundColor: theme.colors.surface }]}
        >
          <View style={[styles.sheetHandle, { backgroundColor: theme.colors.border }]} />
          <View style={styles.sheetContent}>
            <View style={styles.sheetHeader}>
              <ThemedText variant="h3" color="text">
                Share via WhatsApp
              </ThemedText>
              <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
                <X size={14} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* WA Chat Bubble Preview */}
            <View
              style={[
                styles.waPreview,
                { backgroundColor: theme.palette.frost },
              ]}
            >
              <View
                style={[
                  styles.waBubble,
                  { backgroundColor: theme.colors.successSurface },
                ]}
              >
                <ThemedText variant="bodySmall" style={{ color: '#303030', lineHeight: 18 }}>
                  <ThemedText variant="bodySmallStrong" style={{ color: '#303030' }}>
                    Hey! 👋
                  </ThemedText>{' '}
                  Try LocalBites — Bengaluru's neighbourhood app for food, grocery,
                  parcel & local stores all in one place. {'\n\n'}
                  Use my code{' '}
                  <ThemedText variant="bodySmallStrong" style={{ color: '#303030' }}>
                    ARJUN100
                  </ThemedText>{' '}
                  at signup to get{' '}
                  <ThemedText variant="bodySmallStrong" style={{ color: '#303030' }}>
                    ₹100 off
                  </ThemedText>{' '}
                  your first order!{'\n\n'}
                  <ThemedText variant="bodySmallStrong" style={{ color: '#1F8AC9', textDecorationLine: 'underline' }}>
                    localbites.app/i/ARJUN100
                  </ThemedText>
                </ThemedText>
                <ThemedText variant="micro" style={{ color: '#75746E', textAlign: 'right', marginTop: 4 }}>
                  9:41 AM ✓✓
                </ThemedText>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                onPress={onClose}
                style={[
                  styles.btn,
                  styles.btnCancel,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <ThemedText variant="labelStrong" color="text">
                  CANCEL
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleWASend}
                style={[
                  styles.btn,
                  styles.btnConfirm,
                  { backgroundColor: theme.palette.whatsapp },
                ]}
              >
                <ThemedText variant="labelStrong" style={{ color: theme.palette.white }}>
                  PICK CONTACT
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ── Earnings detail sheet ── */}
      <Modal
        visible={activeSheet === 'earn'}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.sheetOverlay} />
        </TouchableWithoutFeedback>
        <View
          style={[styles.sheet, { backgroundColor: theme.colors.surface }]}
        >
          <View style={[styles.sheetHandle, { backgroundColor: theme.colors.border }]} />
          <View style={styles.sheetContent}>
            <View style={styles.sheetHeader}>
              <ThemedText variant="h3" color="text">
                Earnings history
              </ThemedText>
              <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}>
                <X size={14} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Stats Summary */}
              <View
                style={[
                  styles.earnSummary,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <View style={styles.earnSummaryCell}>
                  <ThemedText variant="h3" style={{ color: theme.colors.success }}>
                    ₹{earned}
                  </ThemedText>
                  <ThemedText variant="microStrong" color="textSecondary">
                    PAID
                  </ThemedText>
                </View>
                <View style={[styles.earnSummaryDivider, { backgroundColor: theme.colors.border }]} />
                <View style={styles.earnSummaryCell}>
                  <ThemedText variant="h3" style={{ color: theme.colors.warning }}>
                    ₹{pending}
                  </ThemedText>
                  <ThemedText variant="microStrong" color="textSecondary">
                    PENDING
                  </ThemedText>
                </View>
                <View style={[styles.earnSummaryDivider, { backgroundColor: theme.colors.border }]} />
                <View style={styles.earnSummaryCell}>
                  <ThemedText variant="h3" color="text">
                    ₹{earned + pending}
                  </ThemedText>
                  <ThemedText variant="microStrong" color="textSecondary">
                    LIFETIME
                  </ThemedText>
                </View>
              </View>

              {/* Rows from Redux */}
              {friends
                .filter((friend) => friend.status !== 'invited')
                .map((friend, index, arr) => {
                  const isPaid = friend.status === 'paid';
                  const isLast = index === arr.length - 1;
                  return (
                    <View
                      key={friend.id}
                      style={[
                        styles.earnRow,
                        {
                          borderBottomColor: theme.colors.border,
                          borderBottomWidth: isLast ? 0 : 1,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.earnIcon,
                          {
                            backgroundColor: isPaid
                              ? theme.colors.successSurface
                              : theme.colors.warningSurface,
                          },
                        ]}
                      >
                        {isPaid ? (
                          <Check size={14} color={theme.colors.success} />
                        ) : (
                          <Clock size={14} color={theme.colors.warning} />
                        )}
                      </View>
                      <View style={styles.earnInfo}>
                        <ThemedText variant="bodySmallStrong" color="text">
                          {friend.name} —{' '}
                          {isPaid ? 'first order' : 'awaiting first order'}
                        </ThemedText>
                        <ThemedText
                          variant="micro"
                          color="textSecondary"
                          style={{
                            fontFamily: 'JetBrainsMono_500Medium',
                            marginTop: 2,
                          }}
                        >
                          {isPaid
                            ? `CREDITED ${friend.date} · WALLET`
                            : 'JOINED TODAY · WILL CREDIT ON DELIVERY'}
                        </ThemedText>
                      </View>
                      <ThemedText
                        variant="bodySmallStrong"
                        style={{
                          fontFamily: 'Fraunces_600SemiBold',
                          color: isPaid
                            ? theme.colors.success
                            : theme.colors.warning,
                        }}
                      >
                        + ₹100
                      </ThemedText>
                    </View>
                  );
                })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ── Mega bonus modal ── */}
      <Modal
        visible={activeSheet === 'mega'}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>
        <View style={styles.modalCenterContainer}>
          <View
            style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}
          >
            <View style={styles.modalIconCenter}>
              <View
                style={[
                  styles.modalIconWrap,
                  { backgroundColor: theme.palette.amber },
                ]}
              >
                <Star size={28} color={theme.palette.midnight} />
              </View>
            </View>

            <ThemedText variant="h2" color="text" style={styles.modalTitle}>
              Mega-bonus this month
            </ThemedText>
            <ThemedText
              variant="bodySmall"
              color="textSecondary"
              style={styles.modalSub}
            >
              Refer{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                6 friends
              </ThemedText>{' '}
              in April to unlock a special{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                ₹500 bonus
              </ThemedText>{' '}
              on top of your ₹100 per friend.
            </ThemedText>

            {/* Modal Bonus Card */}
            <View
              style={[
                styles.modalBonusCard,
                { backgroundColor: theme.palette.midnight },
              ]}
            >
              <ThemedText variant="display" style={{ color: theme.palette.amber }}>
                ₹500
              </ThemedText>
              <ThemedText
                variant="labelStrong"
                style={{
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: 10,
                  marginTop: 4,
                }}
              >
                EXTRA BONUS · APRIL
              </ThemedText>

              {/* Progress */}
              <View
                style={[
                  styles.modalProgress,
                  { backgroundColor: 'rgba(255, 255, 255, 0.18)' },
                ]}
              >
                <View
                  style={[
                    styles.modalProgressFill,
                    {
                      width: `${progressPercent}%`,
                      backgroundColor: theme.palette.amber,
                    },
                  ]}
                />
              </View>
              <ThemedText
                variant="microStrong"
                style={{
                  color: theme.palette.white,
                  fontFamily: 'JetBrainsMono_700Bold',
                  marginTop: 6,
                }}
              >
                {joinedCount} of {targetCount} friends · {remaining} more to go
              </ThemedText>
            </View>

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                onPress={onClose}
                style={[
                  styles.btn,
                  styles.btnCancel,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <ThemedText variant="labelStrong" color="text">
                  GOT IT
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onClose();
                  setTimeout(onOpenWhatsApp, 300);
                }}
                style={[
                  styles.btn,
                  styles.btnConfirm,
                  { backgroundColor: theme.palette.midnight },
                ]}
              >
                <ThemedText
                  variant="labelStrong"
                  style={{ color: theme.palette.white }}
                >
                  SHARE NOW
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ── Report abuse modal ── */}
      <Modal
        visible={activeSheet === 'report'}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>
        <View style={styles.modalCenterContainer}>
          <View
            style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}
          >
            <View style={styles.modalIconCenter}>
              <View
                style={[
                  styles.modalIconWrap,
                  { backgroundColor: theme.colors.dangerSurface },
                ]}
              >
                <AlertTriangle size={26} color={theme.colors.danger} />
              </View>
            </View>

            <ThemedText variant="h2" color="text" style={styles.modalTitle}>
              Report referral abuse
            </ThemedText>
            <ThemedText
              variant="bodySmall"
              color="textSecondary"
              style={styles.modalSub}
            >
              Saw fake accounts, code being misused, or someone gaming the
              system? Tell us and we'll investigate within{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                48 hours
              </ThemedText>
              .
            </ThemedText>

            <TextInput
              style={[
                styles.reportTextarea,
                {
                  backgroundColor: theme.colors.surfaceMuted,
                  borderColor: theme.colors.border,
                  color: theme.colors.text,
                },
              ]}
              multiline
              value={reportText}
              onChangeText={setReportText}
              placeholder="Describe what happened (codes, usernames, evidence)…"
              placeholderTextColor={theme.colors.textMuted}
            />

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                onPress={onClose}
                style={[
                  styles.btn,
                  styles.btnCancel,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <ThemedText variant="labelStrong" color="text">
                  CANCEL
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleReportSubmitPress}
                style={[
                  styles.btn,
                  styles.btnConfirm,
                  { backgroundColor: theme.colors.danger },
                ]}
              >
                <ThemedText
                  variant="labelStrong"
                  style={{ color: theme.palette.white }}
                >
                  SUBMIT REPORT
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  sheetOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 29, 47, 0.55)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '88%',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 12,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    marginVertical: 12,
    alignSelf: 'center',
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waPreview: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  waBubble: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 1,
    marginLeft: '10%',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCancel: {},
  btnConfirm: {},
  earnSummary: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  earnSummaryCell: {
    flex: 1,
    alignItems: 'center',
  },
  earnSummaryDivider: {
    width: 1,
    height: 32,
  },
  earnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  earnIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  earnInfo: {
    flex: 1,
  },
  modalOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 29, 47, 0.65)',
  },
  modalCenterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: 20,
    width: '100%',
    maxWidth: 320,
    padding: 22,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 50,
    elevation: 10,
  },
  modalIconCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: 6,
  },
  modalSub: {
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
  modalBonusCard: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    alignItems: 'center',
  },
  modalProgress: {
    height: 8,
    borderRadius: 100,
    marginTop: 12,
    overflow: 'hidden',
    width: '100%',
  },
  modalProgressFill: {
    height: '100%',
    borderRadius: 100,
  },
  reportTextarea: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 12.5,
    height: 80,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
});
