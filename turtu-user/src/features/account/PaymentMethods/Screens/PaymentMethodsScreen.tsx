import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '@/components/layout/screen';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Plus, Wallet, MoreHorizontal, Check, CreditCard, ChevronDown, ChevronUp, Lock, Briefcase, Truck, ChevronRight } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { PaymentActionSheet, AddPaymentMethodSheet, AddCardSheet, AddUpiSheet, TopUpWalletSheet, RemoveConfirmModal } from '../Components/PaymentModals';

const INITIAL_UPI = [
  { id: 'upi1', vpa: '9876543210@paytm', app: 'paytm', isDefault: true, verified: true, lastUsed: 'Today' },
  { id: 'upi2', vpa: 'arjun.kumar@okicici', app: 'gpay', isDefault: false, verified: true, lastUsed: '3 days ago' },
];

const INITIAL_CARDS = [
  { id: 'card1', bank: 'HDFC Bank', number: '•••• •••• •••• 4729', name: 'Arjun Sharma', expiry: '08 / 27', type: 'VISA', isDefault: false, bankType: 'hdfc' },
  { id: 'card2', bank: 'ICICI Bank', number: '•••• •••• •••• 8814', name: 'Arjun Sharma', expiry: '04 / 26', type: 'RuPay', isDefault: false, bankType: 'icici', expired: false },
];

export function PaymentMethodsScreen() {
  const router = useRouter();
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  const { show } = useToast();

  const [walletBalance, setWalletBalance] = useState(450);
  const [upiList, setUpiList] = useState(INITIAL_UPI);
  const [cardList, setCardList] = useState(INITIAL_CARDS);
  
  const [securityExpanded, setSecurityExpanded] = useState(false);

  // Modal states
  const [activeSheet, setActiveSheet] = useState<'action' | 'addMethod' | 'addCard' | 'addUpi' | 'topUp' | 'removeConfirm' | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  const closeModals = () => {
    setActiveSheet(null);
    setSelectedAsset(null);
  };

  const handleSetDefault = () => {
    const asset = selectedAsset;
    if (asset.expired) {
      show('This card has expired. Please update card details before setting as default.', 'error');
      closeModals();
      return;
    }
    
    // reset all defaults
    setUpiList(upiList.map(u => ({ ...u, isDefault: u.id === asset.id })));
    setCardList(cardList.map(c => ({ ...c, isDefault: c.id === asset.id })));
    
    closeModals();
    show(`${asset.bank || asset.vpa} set as default · Used at checkout`, 'success');
  };

  const handleRemoveConfirm = () => {
    const asset = selectedAsset;
    
    if (asset.vpa) {
      setUpiList(upiList.filter(u => u.id !== asset.id));
    } else {
      setCardList(cardList.filter(c => c.id !== asset.id));
    }
    
    closeModals();
    show(`${asset.bank || asset.vpa} removed`, 'success');
  };

  const handleAddCard = (cardData: any) => {
    setCardList([...cardList, { 
      id: Math.random().toString(), 
      bank: 'New Bank', 
      number: `XXXX XXXX XXXX ${cardData.number.slice(-4)}`, 
      name: cardData.name, 
      expiry: cardData.expiry, 
      type: cardData.type, 
      isDefault: false, 
      bankType: 'hdfc' 
    }]);
    closeModals();
    show('Card added successfully', 'success');
  };

  const handleAddUpi = (upiData: any) => {
    setUpiList([...upiList, { 
      id: Math.random().toString(), 
      vpa: upiData.upiId, 
      app: 'gpay', 
      isDefault: false, 
      verified: false, 
      lastUsed: 'Just now' 
    }]);
    closeModals();
    show('Verify to enable instant checkout', 'info');
  };

  const handleTopUp = (amount: number) => {
    setWalletBalance(prev => prev + amount);
    closeModals();
    show(`Wallet topped up · Updated balance`, 'success');
  };

  return (
    <Screen edges={['top', 'bottom']} padding="none">
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Icon icon={ArrowLeft} color="text" size="md" />
        </TouchableOpacity>
        <View style={styles.topNavTitleWrap}>
          <ThemedText variant="h2" style={styles.topNavTitle}>Payment Methods</ThemedText>
          <ThemedText variant="caption" style={styles.topNavSub}>
            <ThemedText variant="captionStrong" style={{ color: colors.text }}>UPI</ThemedText> + <ThemedText variant="captionStrong" style={{ color: colors.text }}>2 cards</ThemedText> saved · <ThemedText variant="captionStrong" style={{ color: colors.text }}>9876543210@paytm</ThemedText> default
          </ThemedText>
        </View>
        <TouchableOpacity 
          style={[styles.iconBtn, { backgroundColor: colors.surfaceActive, borderColor: colors.surfaceActive }]} 
          onPress={() => setActiveSheet('addMethod')}
        >
          <Icon icon={Plus} color="accent" size="md" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.bodyScroll} contentContainerStyle={{ paddingBottom: 32 }}>
        
        <ThemedText variant="labelStrong" style={[styles.sectionTitle, { marginTop: 8 }]}>LocalBites Wallet</ThemedText>
        <LinearGradient colors={[palette.forest, palette.pine]} style={styles.walletCard}>
          <View style={styles.walletRow}>
            <View style={styles.walletIcon}>
              <Icon icon={Wallet} color="white" size="md" />
            </View>
            <View style={styles.walletInfo}>
              <ThemedText variant="labelStrong" style={styles.walletLabel}>CLOSED-LOOP WALLET</ThemedText>
              <ThemedText variant="h2" style={styles.walletName}>LocalBites Wallet</ThemedText>
            </View>
          </View>
          <View style={styles.walletBalanceRow}>
            <View>
              <ThemedText variant="labelStrong" style={styles.walletBalLabel}>CURRENT BALANCE</ThemedText>
              <ThemedText variant="h1" style={styles.walletBal}>₹{walletBalance}</ThemedText>
            </View>
            <TouchableOpacity style={styles.walletAddBtn} onPress={() => setActiveSheet('topUp')}>
              <Icon icon={Plus} color={palette.midnight} size="xs" />
              <ThemedText variant="smallStrong" style={{ color: palette.midnight }}>Add money</ThemedText>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* UPI Section */}
        {upiList.length > 0 && (
          <View style={styles.sectionTitleRow}>
            <ThemedText variant="labelStrong" style={styles.sectionTitleText}>UPI · {upiList.length} saved</ThemedText>
            <TouchableOpacity onPress={() => setActiveSheet('addUpi')}>
              <ThemedText variant="labelStrong" style={styles.sectionTitleAction}>+ Add UPI</ThemedText>
            </TouchableOpacity>
          </View>
        )}
        {upiList.map(upi => (
          <View key={upi.id} style={styles.payItem}>
            <View style={[styles.payIcon, upi.app === 'paytm' ? { backgroundColor: palette.deepBlue } : { backgroundColor: palette.steel }]}>
              <ThemedText variant="labelStrong" style={{ color: palette.white, fontSize: 10 }}>{upi.app === 'paytm' ? 'PT' : 'G'}</ThemedText>
            </View>
            <View style={styles.payInfo}>
              <View style={styles.payTitleRow}>
                <ThemedText variant="bodyStrong" style={styles.payTitle} numberOfLines={1}>{upi.vpa}</ThemedText>
                {upi.isDefault && (
                  <View style={[styles.payDefaultBadge, { backgroundColor: colors.successSurface }]}>
                    <ThemedText variant="labelStrong" style={{ fontSize: 9, color: palette.pine }}>DEFAULT</ThemedText>
                  </View>
                )}
              </View>
              <ThemedText variant="caption" style={styles.paySub}>
                {upi.verified ? <ThemedText variant="captionStrong" style={{ color: palette.pine }}>VERIFIED</ThemedText> : <ThemedText variant="captionStrong" style={{ color: palette.amber }}>PENDING</ThemedText>}
                {' · Last used: ' + upi.lastUsed}
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.actionMenuBtn} onPress={() => { setSelectedAsset(upi); setActiveSheet('action'); }}>
              <Icon icon={MoreHorizontal} color="textSecondary" size="sm" />
            </TouchableOpacity>
          </View>
        ))}



        {/* Cards Section */}
        {cardList.length > 0 && (
          <View style={styles.sectionTitleRow}>
            <ThemedText variant="labelStrong" style={styles.sectionTitleText}>Credit & debit cards · {cardList.length} saved</ThemedText>
            <TouchableOpacity onPress={() => setActiveSheet('addCard')}>
              <ThemedText variant="labelStrong" style={styles.sectionTitleAction}>+ Add card</ThemedText>
            </TouchableOpacity>
          </View>
        )}
        {cardList.map(card => {
          const isHdfc = card.bankType === 'hdfc';
          const bgColors = isHdfc ? [palette.midnight, palette.deepBlue] : [palette.codText, palette.darkRed];
          return (
            <LinearGradient key={card.id} colors={bgColors as any} style={[styles.cardItem, card.expired && { opacity: 0.6 }]}>
              <View style={styles.cardTopRow}>
                <ThemedText variant="h2" style={{ color: palette.white }}>{card.bank}</ThemedText>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  {card.isDefault && (
                    <View style={styles.cardDefaultBadgeW}>
                      <ThemedText variant="labelStrong" style={{ fontSize: 9, color: palette.midnight }}>DEFAULT</ThemedText>
                    </View>
                  )}
                  {card.expired && (
                    <View style={[styles.cardDefaultBadgeW, { backgroundColor: palette.danger }]}>
                      <ThemedText variant="labelStrong" style={{ fontSize: 9, color: palette.white }}>EXPIRED</ThemedText>
                    </View>
                  )}
                  <TouchableOpacity style={styles.cardActionMenuBtn} onPress={() => { setSelectedAsset(card); setActiveSheet('action'); }}>
                    <Icon icon={MoreHorizontal} color="white" size="xs" />
                  </TouchableOpacity>
                </View>
              </View>
              <ThemedText variant="bodyStrong" style={styles.cardNumber}>{card.number}</ThemedText>
              <View style={styles.cardBottomRow}>
                <View>
                  <ThemedText variant="labelStrong" style={styles.cardHolderLabel}>CARDHOLDER</ThemedText>
                  <ThemedText variant="smallStrong" style={styles.cardHolder}>{card.name}</ThemedText>
                </View>
                <View>
                  <ThemedText variant="labelStrong" style={styles.cardHolderLabel}>VALID THRU</ThemedText>
                  <ThemedText variant="smallStrong" style={styles.cardExp}>{card.expiry}</ThemedText>
                </View>
                <ThemedText variant="bodyStrong" style={styles.cardBrand}>{card.type}</ThemedText>
              </View>
            </LinearGradient>
          );
        })}

        {/* Single Add Method Card */}
        <TouchableOpacity style={styles.addMethodCard} onPress={() => setActiveSheet('addMethod')}>
          <View style={styles.addMethodIcon}><Icon icon={Plus} color="textSecondary" size="sm" /></View>
          <View style={styles.addMethodText}>
            <ThemedText variant="bodyStrong" style={styles.addMethodTitle}>Add another method</ThemedText>
            <ThemedText variant="caption" style={styles.addMethodSub}>UPI · Card · Net Banking</ThemedText>
          </View>
          <Icon icon={ChevronRight} color="textSecondary" size="xs" />
        </TouchableOpacity>

        {/* Other Options */}
        <ThemedText variant="labelStrong" style={[styles.sectionTitle, { textTransform: 'none' }]}>Other options</ThemedText>
        
        <TouchableOpacity style={styles.payItem}>
          <View style={[styles.payIcon, { backgroundColor: colors.surfaceActive }]}>
            <Icon icon={Briefcase} color="accent" size="sm" />
          </View>
          <View style={styles.payInfo}>
            <ThemedText variant="bodyStrong" style={styles.payTitle}>Net Banking</ThemedText>
            <ThemedText variant="caption" style={styles.paySub}>
              Pay directly from <ThemedText variant="captionStrong" style={{ color: colors.text }}>HDFC, ICICI, SBI, Axis, Kotak</ThemedText> + 38 more
            </ThemedText>
          </View>
          <Icon icon={ChevronRight} color="textSecondary" size="xs" />
        </TouchableOpacity>


        {/* Security Section */}
        <TouchableOpacity style={styles.securityCard} onPress={() => setSecurityExpanded(!securityExpanded)}>
          <View style={styles.securityRow}>
            <View style={styles.securityIcon}>
              <Icon icon={Lock} color="primary" size="sm" />
            </View>
            <View style={styles.securityText}>
              <View style={styles.securityTitleRow}>
                <ThemedText variant="bodyStrong" style={styles.securityTitle}>Your payments are secure</ThemedText>
                <View style={styles.securityTag}><ThemedText variant="labelStrong" style={{ fontSize: 9, color: palette.pine }}>PCI-DSS</ThemedText></View>
              </View>
              <ThemedText variant="caption" style={styles.securityDesc}>Card data is <ThemedText variant="captionStrong" style={{ color: colors.text }}>never stored</ThemedText> on LocalBites servers. All payments are encrypted and routed via certified gateways.</ThemedText>
            </View>
            <Icon icon={securityExpanded ? ChevronUp : ChevronDown} color="textSecondary" size="sm" />
          </View>
          
          {securityExpanded && (
            <View style={styles.securityDetail}>
              <View style={styles.securityBullet}>
                <Icon icon={Check} color="primary" size="xs" />
                <ThemedText variant="caption" style={{ color: colors.textSecondary, flex: 1 }}><ThemedText variant="captionStrong" style={{ color: colors.text }}>PCI-DSS Level 1</ThemedText> certified payment processing — same standard as banks.</ThemedText>
              </View>
              <View style={styles.securityBullet}>
                <Icon icon={Check} color="primary" size="xs" />
                <ThemedText variant="caption" style={{ color: colors.textSecondary, flex: 1 }}><ThemedText variant="captionStrong" style={{ color: colors.text }}>Tokenisation:</ThemedText> only a token reference is saved, never your real card number.</ThemedText>
              </View>
              <View style={styles.securityBullet}>
                <Icon icon={Check} color="primary" size="xs" />
                <ThemedText variant="caption" style={{ color: colors.textSecondary, flex: 1 }}><ThemedText variant="captionStrong" style={{ color: colors.text }}>3-D Secure</ThemedText> auto-trigger on every card transaction · OTP confirmation.</ThemedText>
              </View>
              <View style={styles.securityBullet}>
                <Icon icon={Check} color="primary" size="xs" />
                <ThemedText variant="caption" style={{ color: colors.textSecondary, flex: 1 }}><ThemedText variant="captionStrong" style={{ color: colors.text }}>Refund guarantee:</ThemedText> failed payments auto-refund within 3–5 business days.</ThemedText>
              </View>
            </View>
          )}
        </TouchableOpacity>

      </ScrollView>

      {/* Modals */}
      <PaymentActionSheet 
        visible={activeSheet === 'action'} 
        onClose={closeModals} 
        onSetDefault={handleSetDefault}
        onRemove={() => setActiveSheet('removeConfirm')}
        onEdit={() => {
          setActiveSheet(null);
          setTimeout(() => {
            if (selectedAsset && 'vpa' in selectedAsset) {
              setActiveSheet('addUpi');
            } else if (selectedAsset && 'number' in selectedAsset) {
              setActiveSheet('addCard');
            }
          }, 300);
        }}
        assetName={selectedAsset?.bank || selectedAsset?.vpa}
        isDefault={selectedAsset?.isDefault}
      />
      <RemoveConfirmModal
        visible={activeSheet === 'removeConfirm'}
        onClose={closeModals}
        onConfirm={handleRemoveConfirm}
        assetName={selectedAsset?.bank || selectedAsset?.vpa}
      />
      <AddPaymentMethodSheet
        visible={activeSheet === 'addMethod'}
        onClose={closeModals}
        onSelectCard={() => setActiveSheet('addCard')}
        onSelectUpi={() => setActiveSheet('addUpi')}
      />
      <AddCardSheet
        visible={activeSheet === 'addCard'}
        onClose={closeModals}
        onSave={handleAddCard}
        initialData={selectedAsset}
      />
      <AddUpiSheet
        visible={activeSheet === 'addUpi'}
        onClose={closeModals}
        onSave={handleAddUpi}
        initialData={selectedAsset}
      />
      <TopUpWalletSheet
        visible={activeSheet === 'topUp'}
        onClose={closeModals}
        onConfirm={handleTopUp}
      />

    </Screen>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  topNav: { backgroundColor: colors.surface, paddingTop: 16, paddingBottom: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 38, height: 38, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  topNavTitleWrap: { flex: 1 },
  topNavTitle: { color: colors.text, letterSpacing: -0.01 },
  topNavSub: { color: colors.textSecondary, marginTop: 2 },
  bodyScroll: { flex: 1, backgroundColor: colors.background, paddingTop: 12 },
  
  sectionTitle: { color: colors.textSecondary, marginHorizontal: 16, marginTop: 14, marginBottom: 8, letterSpacing: 0.6 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 16, marginTop: 14, marginBottom: 8 },
  sectionTitleText: { color: colors.textSecondary, letterSpacing: 0.6 },
  sectionTitleAction: { color: palette.forest, letterSpacing: 0.6 },
  
  walletCard: { marginHorizontal: 16, marginBottom: 12, borderRadius: 16, padding: 14, elevation: 4 },
  walletRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  walletIcon: { width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  walletInfo: { flex: 1 },
  walletLabel: { color: 'rgba(255,255,255,0.85)', letterSpacing: 0.6 },
  walletName: { fontSize: 16, fontWeight: '500', color: palette.white, marginTop: 2, letterSpacing: -0.1 },
  walletBalanceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.18)' },
  walletBal: { color: palette.white },
  walletBalLabel: { color: 'rgba(255,255,255,0.7)', letterSpacing: 0.6, marginBottom: 4 },
  walletAddBtn: { backgroundColor: palette.amber, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 100, elevation: 4, flexDirection: 'row', alignItems: 'center', gap: 5 },

  payItem: { marginHorizontal: 16, marginBottom: 8, backgroundColor: colors.surface, borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: colors.border },
  payIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  payInfo: { flex: 1 },
  payTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  payTitle: { color: colors.text },
  payDefaultBadge: { backgroundColor: colors.surfaceActive, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  paySub: { color: colors.textSecondary },
  actionMenuBtn: { padding: 4 },

  cardItem: { marginHorizontal: 16, marginBottom: 10, borderRadius: 14, padding: 14, minHeight: 130, justifyContent: 'space-between', elevation: 4 },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardDefaultBadgeW: { backgroundColor: palette.amber, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  cardActionMenuBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  cardNumber: { color: palette.white, letterSpacing: 2, fontSize: 16 },
  cardBottomRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  cardHolderLabel: { color: 'rgba(255,255,255,0.65)', fontSize: 9, marginBottom: 2 },
  cardHolder: { color: palette.white, textTransform: 'capitalize' },
  cardExp: { color: palette.white, letterSpacing: 1 },
  cardBrand: { color: palette.white, fontFamily: 'Fraunces', fontSize: 18, fontStyle: 'italic', letterSpacing: -0.5 },

  addMethodCard: { marginHorizontal: 16, marginBottom: 12, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderStyle: 'dashed', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  addMethodIcon: { width: 38, height: 38, backgroundColor: colors.background, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  addMethodText: { flex: 1 },
  addMethodTitle: { color: colors.text },
  addMethodSub: { color: colors.textSecondary, marginTop: 2 },

  securityCard: { marginHorizontal: 16, marginTop: 16, backgroundColor: colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border },
  securityRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  securityIcon: { width: 38, height: 38, backgroundColor: colors.successSurface, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  securityText: { flex: 1 },
  securityTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  securityTitle: { color: colors.text },
  securityTag: { backgroundColor: colors.successSurface, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  securityDesc: { color: colors.textSecondary },
  securityDetail: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border, borderStyle: 'dashed', gap: 6 },
  securityBullet: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
});
