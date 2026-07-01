import React from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView, TouchableWithoutFeedback } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Wallet, Star, ChevronRight, CheckCircle2, LogOut, Plus, ArrowUp, Minus, Coins } from '@/icons';
import { useTheme } from '@/theme';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';

// ----------------------------------------------------------------------
// Base Components
// ----------------------------------------------------------------------

interface CenterModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

function CenterModal({ visible, onClose, children }: CenterModalProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function BottomSheet({ visible, onClose, title, children }: BottomSheetProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[styles.overlay, { justifyContent: 'flex-end' }]}>
          <TouchableWithoutFeedback>
            <View style={[styles.sheetContent, { backgroundColor: colors.surface }]}>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetHeader}>
                <ThemedText style={styles.sheetTitle}>{title}</ThemedText>
                <TouchableOpacity style={styles.sheetCloseBtn} onPress={onClose}>
                  <Icon icon={X} color="textSecondary" size="sm" />
                </TouchableOpacity>
              </View>
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

// ----------------------------------------------------------------------
// Specific Modals
// ----------------------------------------------------------------------

export function LogoutModal({ visible, onClose, onConfirm }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <CenterModal visible={visible} onClose={onClose}>
      <View style={[styles.modalIconWrap, { backgroundColor: palette.dangerSurface }]}>
        <Icon icon={LogOut} color="danger" size="md" />
      </View>
      <ThemedText style={styles.modalTitle}>Log out of LocalBites?</ThemedText>
      <ThemedText style={styles.modalSub}>
        Your <ThemedText style={{ fontWeight: '700', color: colors.text }}>2 ongoing orders</ThemedText> will continue tracking via SMS. You can sign back in any time.
      </ThemedText>
      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.background }]} onPress={onClose}>
          <ThemedText style={[styles.modalBtnText, { color: colors.text }]}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.danger }]} onPress={onConfirm}>
          <ThemedText style={[styles.modalBtnText, { color: palette.white }]}>LOG OUT</ThemedText>
        </TouchableOpacity>
      </View>
    </CenterModal>
  );
}

export function PlusModal({ visible, onClose, onConfirm }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <CenterModal visible={visible} onClose={onClose}>
      <View style={[styles.modalIconWrap, { backgroundColor: palette.warningSurface }]}>
        <Icon icon={Star} color="warning" size="md" />
      </View>
      <ThemedText style={styles.modalTitle}>Try LocalBites Plus free</ThemedText>
      <ThemedText style={styles.modalSub}>
        First month free, then <ThemedText style={{ fontWeight: '700', color: colors.text }}>₹149/month</ThemedText>. Free delivery on all orders, priority support, exclusive deals across food, grocery, parcel, and stores.
      </ThemedText>
      <View style={styles.modalActions}>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.background }]} onPress={onClose}>
          <ThemedText style={[styles.modalBtnText, { color: colors.text }]}>MAYBE LATER</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.amber }]} onPress={onConfirm}>
          <ThemedText style={[styles.modalBtnText, { color: palette.midnight }]}>START FREE TRIAL</ThemedText>
        </TouchableOpacity>
      </View>
    </CenterModal>
  );
}

export function WalletSheet({ visible, onClose, balance }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <BottomSheet visible={visible} onClose={onClose} title="LocalBites Wallet">
      <LinearGradient colors={[palette.forest, palette.pine]} style={styles.walletBalCard}>
        <ThemedText style={styles.walletBalLabel}>CURRENT BALANCE</ThemedText>
        <ThemedText style={styles.walletBalNum}>₹{balance.toFixed(2)}</ThemedText>
      </LinearGradient>

      <View style={styles.qaGrid}>
        <TouchableOpacity style={styles.qaTile}>
          <View style={styles.qaTileIcon}>
            <Icon icon={Plus} color="warning" size="sm" />
          </View>
          <ThemedText style={styles.qaTileLabel}>Add money</ThemedText>
          <ThemedText style={styles.qaTileSub}>UPI · Card · Net banking</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.qaTile}>
          <View style={styles.qaTileIcon}>
            <Icon icon={ArrowUp} color="warning" size="sm" />
          </View>
          <ThemedText style={styles.qaTileLabel}>Withdraw</ThemedText>
          <ThemedText style={styles.qaTileSub}>To bank account</ThemedText>
        </TouchableOpacity>
      </View>

      <ThemedText style={styles.txnSectionTitle}>RECENT TRANSACTIONS</ThemedText>
      <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 200 }}>
        {/* Mock transactions */}
        <View style={styles.txnRow}>
          <View style={[styles.txnIcon, { backgroundColor: palette.paper }]}>
            <Icon icon={Minus} color="textSecondary" size="xs" />
          </View>
          <View style={styles.txnInfo}>
            <ThemedText style={styles.txnTitle}>Order #LBM4XK29P</ThemedText>
            <ThemedText style={styles.txnSub}>28 APR · 09:41 · 3 stores</ThemedText>
          </View>
          <ThemedText style={[styles.txnAmount, { color: colors.text }]}>- ₹2,160</ThemedText>
        </View>
        <View style={styles.txnRow}>
          <View style={[styles.txnIcon, { backgroundColor: palette.frost }]}>
            <Icon icon={Plus} color="success" size="xs" />
          </View>
          <View style={styles.txnInfo}>
            <ThemedText style={styles.txnTitle}>Refund · Sapna rejected</ThemedText>
            <ThemedText style={styles.txnSub}>28 APR · 09:46</ThemedText>
          </View>
          <ThemedText style={[styles.txnAmount, { color: palette.forest }]}>+ ₹399</ThemedText>
        </View>
      </ScrollView>
    </BottomSheet>
  );
}

export function CoinsSheet({ visible, onClose, balance }: any) {
  const { colors, palette, fontFamilies } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <BottomSheet visible={visible} onClose={onClose} title="LocalCoins">
      <LinearGradient colors={[palette.amber, palette.gold]} style={[styles.walletBalCard, { overflow: 'hidden' }]}>
        <View style={styles.coinsGlow} />
        <ThemedText style={[styles.walletBalLabel, { color: palette.midnight }]}>YOUR LOCALCOINS</ThemedText>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Svg width={28} height={28} viewBox="0 0 24 24" fill="currentColor">
            <Circle cx={12} cy={12} r={10} fill={palette.white} />
            <SvgText x={12} y={16} textAnchor="middle" fontFamily={fontFamilies.display} fontSize={13} fontWeight="700" fill={palette.gold}>
              L
            </SvgText>
          </Svg>
          <ThemedText style={[styles.walletBalNum, { color: palette.midnight }]}>{balance.toLocaleString()}</ThemedText>
        </View>
        <ThemedText style={[styles.coinsMeta, { color: palette.midnight }]}>
          = <ThemedText style={{ fontWeight: '700', color: palette.midnight }}>₹{(balance / 10).toFixed(0)}</ThemedText> off your next order · Earn 1 coin per ₹10 spent
        </ThemedText>
      </LinearGradient>

      <ThemedText style={styles.txnSectionTitle}>RECENT EARNINGS</ThemedText>
      <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 150 }}>
        <View style={styles.txnRow}>
          <View style={[styles.txnIcon, { backgroundColor: palette.warningSurface }]}><Icon icon={Coins} color="warning" size="xs" /></View>
          <View style={styles.txnInfo}>
            <ThemedText style={styles.txnTitle}>Multi-store order</ThemedText>
            <ThemedText style={styles.txnSub}>28 APR · ₹2,160 spent</ThemedText>
          </View>
          <ThemedText style={[styles.txnAmount, { color: palette.gold }]}>+216</ThemedText>
        </View>
        <View style={styles.txnRow}>
          <View style={[styles.txnIcon, { backgroundColor: palette.warningSurface }]}><Icon icon={Coins} color="warning" size="xs" /></View>
          <View style={styles.txnInfo}>
            <ThemedText style={styles.txnTitle}>Refer-a-friend bonus</ThemedText>
            <ThemedText style={styles.txnSub}>25 APR · Priya joined</ThemedText>
          </View>
          <ThemedText style={[styles.txnAmount, { color: palette.gold }]}>+500</ThemedText>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.useCoinsBtn}>
        <ThemedText variant="smallStrong" style={styles.useCoinsLabel}>Use coins on next order</ThemedText>
        <ThemedText variant="caption" style={styles.useCoinsSub}>10 coins = ₹1 discount</ThemedText>
      </TouchableOpacity>
    </BottomSheet>
  );
}

export function LanguageSheet({ visible, onClose, currentLang, onSelect }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  
  const langs = [
    { code: 'EN', title: 'English', sub: 'Default · Recommended', name: 'English', native: 'English' },
    { code: 'KN', title: 'Kannada · ಕನ್ನಡ', sub: 'For Bengaluru locals', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'HI', title: 'Hindi · हिन्दी', sub: 'North Indian users', name: 'Hindi', native: 'हिन्दी' },
    { code: 'TA', title: 'Tamil · தமிழ்', sub: 'Tamil-speaking users', name: 'Tamil', native: 'தமிழ்' },
  ];

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Choose language">
      <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 300 }}>
        {langs.map(l => {
          const isSelected = currentLang === l.code;
          return (
            <TouchableOpacity 
              key={l.code}
              style={[
                styles.langRow, 
                { borderColor: isSelected ? palette.forest : colors.border },
                isSelected && { backgroundColor: palette.frost }
              ]}
              onPress={() => onSelect(l)}
            >
              <View style={styles.langInfo}>
                <ThemedText style={[styles.langTitle, isSelected && { color: palette.pine }]}>{l.title}</ThemedText>
                <ThemedText style={[styles.langSub, isSelected && { color: palette.pine }]}>{l.sub}</ThemedText>
              </View>
              <View style={[styles.langRadio, isSelected && { borderColor: palette.forest, backgroundColor: palette.forest }]}>
                {isSelected && <View style={styles.langRadioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </BottomSheet>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 50,
    shadowOffset: { width: 0, height: 20 },
    elevation: 10,
  },
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontFamily: 'Fraunces',
    fontSize: 19,
    fontWeight: '500',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.01,
  },
  modalSub: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  modalBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  sheetContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 14,
    marginHorizontal: -24,
    marginBottom: -24,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    backgroundColor: colors.divider,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontFamily: 'Fraunces',
    fontSize: 19,
    fontWeight: '500',
    color: colors.text,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletBalCard: {
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 14,
  },
  walletBalLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 4,
  },
  walletBalNum: {
    fontFamily: 'Fraunces',
    fontSize: 36,
    fontWeight: '600',
    color: '#FFF',
    letterSpacing: -0.02,
    lineHeight: 36,
  },
  coinsGlow: {
    position: 'absolute',
    top: -30,
    left: -30,
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 50,
  },
  coinsMeta: {
    fontSize: 10.5,
    marginTop: 6,
    opacity: 0.8,
  },
  qaGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  qaTile: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  qaTileIcon: {
    width: 36,
    height: 36,
    backgroundColor: colors.surfaceInverse,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  qaTileLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  qaTileSub: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  txnSectionTitle: {
    fontSize: 10,
    color: colors.textSecondary,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 8,
  },
  txnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    gap: 10,
  },
  txnIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txnInfo: {
    flex: 1,
  },
  txnTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  txnSub: {
    fontSize: 9.5,
    color: colors.textSecondary,
    marginTop: 2,
  },
  txnAmount: {
    fontFamily: 'Fraunces',
    fontSize: 14,
    fontWeight: '600',
  },
  useCoinsBtn: {
    backgroundColor: colors.surfaceInverse,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  useCoinsLabel: {
    color: colors.background,
  },
  useCoinsSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginTop: 2,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  langInfo: {
    flex: 1,
  },
  langTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  langSub: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  langRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langRadioInner: {
    width: 8,
    height: 8,
    backgroundColor: colors.background,
    borderRadius: 4,
  },
});
