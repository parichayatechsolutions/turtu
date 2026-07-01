import React, { useState, useEffect } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Switch, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Trash2, Check, Lock, ChevronDown, ChevronUp, CreditCard, Briefcase, Truck, IndianRupee, CheckCircle2, Edit } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast/ToastContext';

// Generic BottomSheet
function BottomSheet({ visible, onClose, title, children }: { visible: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={[styles.overlay, { justifyContent: 'flex-end', padding: 0 }]}>
            <TouchableWithoutFeedback>
              <View style={styles.sheet}>
                <View style={styles.sheetHandle} />
                <View style={[styles.sheetContent, { flexShrink: 1 }]}>
                  <View style={styles.sheetHeader}>
                    <ThemedText variant="h2" style={styles.sheetTitle}>{title}</ThemedText>
                    <TouchableOpacity style={styles.sheetCloseBtn} onPress={onClose}>
                      <Icon icon={X} color="textSecondary" size="sm" />
                    </TouchableOpacity>
                  </View>
                  {children}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// Remove Confirmation Modal
export function RemoveConfirmModal({ visible, onClose, onConfirm, assetName }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={[styles.modalIconWrap, { backgroundColor: colors.dangerSurface }]}>
              <Icon icon={Trash2} color="danger" size="md" />
            </View>
            <ThemedText variant="h2" style={styles.modalTitle}>Remove this payment method?</ThemedText>
            <ThemedText variant="body" style={styles.modalSub}>
              Remove <ThemedText variant="bodyStrong" style={{ color: colors.text }}>{assetName}</ThemedText> from your saved methods. You can always add it back later.
            </ThemedText>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: colors.surface }]} onPress={onClose}>
                <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Keep</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: palette.danger }]} onPress={onConfirm}>
                <ThemedText variant="bodyStrong" style={{ color: palette.white }}>Remove</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Action Bottom Sheet for Edit/Remove/Default
export function PaymentActionSheet({ visible, onClose, onSetDefault, onRemove, onEdit, assetName, isDefault }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Method options">
      <View style={{ gap: 12 }}>
        {!isDefault && (
          <TouchableOpacity style={styles.actionItemRow} onPress={onSetDefault}>
            <View style={[styles.actionRowIcon, { backgroundColor: colors.successSurface }]}>
              <Icon icon={CheckCircle2} color="success" size="sm" />
            </View>
            <View style={styles.actionRowText}>
              <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Set as default</ThemedText>
              <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Used at checkout for all orders</ThemedText>
            </View>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.actionItemRow} onPress={onEdit}>
          <View style={[styles.actionRowIcon, { backgroundColor: colors.surfaceActive }]}>
            <Icon icon={Edit} color="textSecondary" size="sm" />
          </View>
          <View style={styles.actionRowText}>
            <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Edit details</ThemedText>
            <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Update billing info</ThemedText>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionItemRow, { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16 }]} onPress={onRemove}>
          <View style={[styles.actionRowIcon, { backgroundColor: colors.dangerSurface }]}>
            <Icon icon={Trash2} color="danger" size="sm" />
          </View>
          <View style={styles.actionRowText}>
            <ThemedText variant="bodyStrong" style={{ color: palette.danger }}>Remove method</ThemedText>
            <ThemedText variant="caption" style={{ color: colors.textSecondary }}>You can re-add anytime</ThemedText>
          </View>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

// Add Payment Method Selector Sheet
export function AddPaymentMethodSheet({ visible, onClose, onSelectCard, onSelectUpi }: any) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors, palette);
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Add payment method">
      <View style={styles.methodGrid}>
        <TouchableOpacity style={styles.methodTile} onPress={onSelectUpi}>
          <LinearGradient colors={[palette.upiText, palette.midnight]} style={styles.methodTileIcon}>
            <ThemedText variant="labelStrong" style={{ color: palette.white }}>UPI</ThemedText>
          </LinearGradient>
          <ThemedText variant="bodyStrong" style={styles.methodTileTitle}>UPI</ThemedText>
          <ThemedText variant="caption" style={styles.methodTileSub}>GPay · PhonePe · Paytm</ThemedText>
          <View style={[styles.methodTileTag, { backgroundColor: palette.amber }]}>
            <ThemedText variant="labelStrong" style={{ fontSize: 8.5, color: palette.midnight }}>FASTEST</ThemedText>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.methodTile} onPress={onSelectCard}>
          <LinearGradient colors={[palette.steel, palette.midnight]} style={styles.methodTileIcon}>
            <Icon icon={CreditCard} color="white" size="sm" />
          </LinearGradient>
          <ThemedText variant="bodyStrong" style={styles.methodTileTitle}>Card</ThemedText>
          <ThemedText variant="caption" style={styles.methodTileSub}>Credit / debit card</ThemedText>
          <ThemedText variant="caption" style={styles.methodTileSub}>Visa · MC · RuPay</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.methodTile} onPress={() => {}}>
          <LinearGradient colors={[palette.amber, palette.gold]} style={styles.methodTileIcon}>
            <Icon icon={Briefcase} color={palette.midnight} size="sm" />
          </LinearGradient>
          <ThemedText variant="bodyStrong" style={styles.methodTileTitle}>Net Banking</ThemedText>
          <ThemedText variant="caption" style={styles.methodTileSub}>43 banks supported</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.methodTile, { opacity: 0.8 }]} onPress={() => {}}>
          <View style={[styles.methodTileIcon, { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border }]}>
            <Icon icon={IndianRupee} color="textSecondary" size="sm" />
          </View>
          <ThemedText variant="bodyStrong" style={styles.methodTileTitle}>Cash on Delivery</ThemedText>
          <ThemedText variant="caption" style={styles.methodTileSub}>Selected at checkout</ThemedText>
          <View style={styles.methodTileTag}>
            <ThemedText variant="labelStrong" style={{ fontSize: 8.5, color: colors.textSecondary }}>ORDER-TIME ONLY</ThemedText>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.securityFooter}>
        <Icon icon={Lock} color="primary" size="xs" />
        <ThemedText variant="caption" style={{ color: palette.forest, flex: 1 }}>
          <ThemedText variant="captionStrong" style={{ color: palette.forest }}>Bank-grade encryption</ThemedText> · Card data tokenised · LocalBites is PCI-DSS certified
        </ThemedText>
      </View>
    </BottomSheet>
  );
}

// Add Card Modal
export function AddCardSheet({ visible, onClose, onSave, initialData }: any) {
  const { colors, palette, typography } = useTheme();
  const styles = getStyles(colors, palette);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [saveCard, setSaveCard] = useState(true);

  useEffect(() => {
    if (visible && initialData && 'number' in initialData) {
      setCardNumber(initialData.number);
      setExpiry(initialData.expiry);
      setName(initialData.name);
      setCvv('123'); // dummy pre-fill for existing
    } else if (visible) {
      setCardNumber(''); setExpiry(''); setName(''); setCvv('');
    }
  }, [visible, initialData]);

  // Auto-detect network logic mock
  const isVisa = cardNumber.startsWith('4');
  const isMastercard = cardNumber.startsWith('5');
  const networkColor = isVisa ? [palette.midnight, palette.deepBlue] : isMastercard ? [palette.codText, palette.darkRed] : [palette.steel, palette.midnight];

  const handleCardNumberChange = (text: string) => {
    let formatted = text.replace(/\D/g, '').substring(0, 16);
    formatted = formatted.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (text: string) => {
    let formatted = text.replace(/\D/g, '').substring(0, 4);
    if (formatted.length > 2) {
      formatted = `${formatted.substring(0, 2)}/${formatted.substring(2, 4)}`;
    }
    setExpiry(formatted);
  };

  const isFormValid = cardNumber.replace(/\s/g, '').length === 16 && expiry.length === 5 && cvv.length >= 3 && name.length > 2;

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Add a card">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
        {/* Virtual Card Preview */}
        <LinearGradient colors={networkColor as any} style={styles.virtualCard}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <ThemedText variant="h2" style={{ color: palette.white, fontSize: 14 }}>Your card</ThemedText>
            <View style={{ width: 28, height: 22, backgroundColor: palette.gold, borderRadius: 4 }} />
          </View>
          <ThemedText variant="bodyStrong" style={{ color: palette.white, marginTop: 16, fontSize: 18, letterSpacing: 2 }}>{cardNumber || '•••• •••• •••• ••••'}</ThemedText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
            <View>
              <ThemedText variant="caption" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 9 }}>CARDHOLDER</ThemedText>
              <ThemedText variant="smallStrong" style={{ color: palette.white, textTransform: 'uppercase' }}>{name || 'Your name'}</ThemedText>
            </View>
            <View>
              <ThemedText variant="caption" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 9 }}>VALID THRU</ThemedText>
              <ThemedText variant="smallStrong" style={{ color: palette.white }}>{expiry || 'MM / YY'}</ThemedText>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.sfRow}>
          <ThemedText variant="labelStrong" style={styles.sfLabel}>CARD NUMBER <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
          <TextInput 
            style={[typography.bodyStrong, styles.sfInput]} 
            placeholder="0000 0000 0000 0000"
            placeholderTextColor={colors.textPlaceholder}
            keyboardType="number-pad"
            value={cardNumber}
            onChangeText={handleCardNumberChange}
          />
        </View>

        <View style={styles.splitRow}>
          <View style={{ flex: 1 }}>
            <ThemedText variant="labelStrong" style={styles.sfLabel}>EXPIRY <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
            <TextInput 
              style={[typography.bodyStrong, styles.sfInput]} 
              placeholder="MM/YY"
              placeholderTextColor={colors.textPlaceholder}
              keyboardType="number-pad"
              value={expiry}
              onChangeText={handleExpiryChange}
            />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="labelStrong" style={styles.sfLabel}>CVV <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
            <TextInput 
              style={[typography.bodyStrong, styles.sfInput]} 
              placeholder="123"
              placeholderTextColor={colors.textPlaceholder}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              value={cvv}
              onChangeText={t => setCvv(t.replace(/\D/g, ''))}
            />
          </View>
        </View>

        <View style={styles.sfRow}>
          <ThemedText variant="labelStrong" style={styles.sfLabel}>NAME ON CARD <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
          <TextInput 
            style={[typography.bodyStrong, styles.sfInput]} 
            placeholder="As printed on card"
            placeholderTextColor={colors.textPlaceholder}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.toggleRowText}>
            <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Save card for faster checkout</ThemedText>
            <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Tokenised securely · Never stored on our servers</ThemedText>
          </View>
          <Switch 
            value={saveCard} 
            onValueChange={setSaveCard} 
            trackColor={{ false: colors.border, true: palette.forest }}
            thumbColor={colors.surface}
          />
        </View>

        <View style={styles.securityFooter}>
          <Icon icon={Lock} color="primary" size="xs" />
          <ThemedText variant="caption" style={{ color: palette.forest, flex: 1 }}>
            <ThemedText variant="captionStrong" style={{ color: palette.forest }}>PCI-DSS encrypted</ThemedText> · 3-D Secure on every transaction · Tokenised via RBI-approved gateway
          </ThemedText>
        </View>
      </ScrollView>

      <View style={styles.sheetStickyBottom}>
        <TouchableOpacity style={[styles.sheetBtn, styles.sheetBtnCancel]} onPress={onClose}>
          <ThemedText variant="bodyStrong" style={{ color: colors.text, textTransform: 'uppercase' }}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sheetBtn, styles.sheetBtnConfirm, !isFormValid && { opacity: 0.5 }]} 
          disabled={!isFormValid}
          onPress={() => onSave({ number: cardNumber, name, expiry, type: isVisa ? 'VISA' : 'MASTERCARD' })}
        >
          <ThemedText variant="bodyStrong" style={{ color: colors.surface, textTransform: 'uppercase' }}>SAVE CARD</ThemedText>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

// Add UPI Modal
export function AddUpiSheet({ visible, onClose, onSave, initialData }: any) {
  const { colors, palette, typography } = useTheme();
  const styles = getStyles(colors, palette);
  const [upiId, setUpiId] = useState('');
  const [makeDefault, setMakeDefault] = useState(false);

  useEffect(() => {
    if (visible && initialData && 'vpa' in initialData) {
      setUpiId(initialData.vpa);
      setMakeDefault(initialData.isDefault);
    } else if (visible) {
      setUpiId(''); setMakeDefault(false);
    }
  }, [visible, initialData]);

  const isFormValid = upiId.includes('@') && upiId.length > 5;

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Add UPI ID">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
        <View style={[styles.sfRow, { marginBottom: 8 }]}>
          <ThemedText variant="labelStrong" style={styles.sfLabel}>UPI ID <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
          <TextInput 
            style={[typography.bodyStrong, styles.sfInput]} 
            placeholder="yourname@upi"
            placeholderTextColor={colors.textPlaceholder}
            autoCapitalize="none"
            value={upiId}
            onChangeText={setUpiId}
          />
          <ThemedText variant="caption" style={{ color: colors.textSecondary, marginTop: 4 }}>
            Format: <ThemedText variant="captionStrong" style={{ color: colors.text }}>username@bankname</ThemedText> (e.g. arjun@okhdfcbank, 9876@paytm)
          </ThemedText>
        </View>
        
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {[{label: '@paytm', val: '@paytm'}, {label: '@okhdfcbank', val: '@okhdfcbank'}, {label: '@oksbi', val: '@oksbi'}, {label: '@ybl (PhonePe)', val: '@ybl'}].map(suffix => (
            <TouchableOpacity key={suffix.val} style={[styles.suffixChip, { borderRadius: 100, paddingVertical: 4, paddingHorizontal: 10 }]} onPress={() => setUpiId(prev => prev.split('@')[0] + suffix.val)}>
              <ThemedText variant="smallStrong" style={{ color: colors.text }}>{suffix.label}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.toggleRowText}>
            <ThemedText variant="bodyStrong" style={{ color: colors.text }}>Make default</ThemedText>
            <ThemedText variant="caption" style={{ color: colors.textSecondary }}>Used at checkout for all orders</ThemedText>
          </View>
          <Switch 
            value={makeDefault} 
            onValueChange={setMakeDefault} 
            trackColor={{ false: colors.border, true: palette.forest }}
            thumbColor={colors.surface}
          />
        </View>

        <View style={styles.securityFooter}>
          <Icon icon={Check} color="primary" size="xs" />
          <ThemedText variant="caption" style={{ color: palette.forest, flex: 1 }}>
            <ThemedText variant="captionStrong" style={{ color: palette.forest }}>Verification step</ThemedText> · We'll send a request for ₹1 to confirm. It will be auto-refunded.
          </ThemedText>
        </View>
      </ScrollView>

      <View style={styles.sheetStickyBottom}>
        <TouchableOpacity style={[styles.sheetBtn, styles.sheetBtnCancel]} onPress={onClose}>
          <ThemedText variant="bodyStrong" style={{ color: colors.text, textTransform: 'uppercase' }}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sheetBtn, styles.sheetBtnConfirm, !isFormValid && { opacity: 0.5 }]} 
          disabled={!isFormValid}
          onPress={() => onSave({ upiId })}
        >
          <ThemedText variant="bodyStrong" style={{ color: colors.surface, textTransform: 'uppercase' }}>VERIFY & SAVE</ThemedText>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

// Top Up Wallet Modal
export function TopUpWalletSheet({ visible, onClose, onConfirm }: any) {
  const { colors, palette, typography } = useTheme();
  const styles = getStyles(colors, palette);
  const [amount, setAmount] = useState('500');

  const parsedAmount = parseInt(amount || '0', 10);
  const isFormValid = parsedAmount >= 10 && parsedAmount <= 10000;

  const addAmount = (val: number) => {
    setAmount((parsedAmount + val).toString());
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Add money to wallet">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
        <View style={styles.sfRow}>
          <ThemedText variant="labelStrong" style={styles.sfLabel}>AMOUNT <ThemedText variant="labelStrong" style={{ color: palette.danger }}>*</ThemedText></ThemedText>
          <TextInput 
            style={[typography.bodyStrong, styles.sfInput, { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', letterSpacing: 0.5 }]} 
            keyboardType="number-pad"
            placeholder="₹500"
            placeholderTextColor={colors.textPlaceholder}
            value={amount ? `₹${amount}` : ''}
            onChangeText={t => setAmount(t.replace(/\D/g, ''))}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20 }}>
          {[{v: 200, l: '+ ₹200'}, {v: 500, l: '+ ₹500'}, {v: 1000, l: '+ ₹1,000'}, {v: 2000, l: '+ ₹2,000'}].map(item => {
            const isSelected = parsedAmount === item.v;
            return (
              <TouchableOpacity key={item.v} style={[styles.suffixChip, isSelected && { backgroundColor: palette.midnight, borderColor: palette.midnight }]} onPress={() => setAmount(item.v.toString())}>
                <ThemedText variant="smallStrong" style={{ color: isSelected ? palette.white : colors.textSecondary }}>{item.l}</ThemedText>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.sfRow}>
          <ThemedText variant="labelStrong" style={styles.sfLabel}>PAY USING</ThemedText>
          <TouchableOpacity style={[styles.paymentSourceBox, { padding: 12 }]}>
            <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: palette.deepBlue, alignItems: 'center', justifyContent: 'center' }}>
              <ThemedText variant="labelStrong" style={{ color: palette.white, fontSize: 10 }}>PT</ThemedText>
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <ThemedText variant="bodyStrong" style={{ color: colors.text, fontSize: 13 }}>9876543210@paytm</ThemedText>
              <ThemedText variant="caption" style={{ color: colors.textSecondary, fontSize: 10, marginTop: 2 }}>Default UPI · Tap to change</ThemedText>
            </View>
            <Icon icon={ChevronDown} color="textSecondary" size="xs" style={{ transform: [{ rotate: '-90deg' }] }} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.sheetStickyBottom}>
        <TouchableOpacity style={[styles.sheetBtn, styles.sheetBtnCancel]} onPress={onClose}>
          <ThemedText variant="bodyStrong" style={{ color: colors.text, textTransform: 'uppercase' }}>CANCEL</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sheetBtn, styles.sheetBtnConfirm, !isFormValid && { opacity: 0.5 }]} 
          disabled={!isFormValid}
          onPress={() => onConfirm(parsedAmount)}
        >
          <ThemedText variant="bodyStrong" style={{ color: colors.surface, textTransform: 'uppercase' }}>ADD ₹{parsedAmount}</ThemedText>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

const getStyles = (colors: any, palette: any) => StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,29,47,0.55)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  modal: { width: '100%', maxWidth: 320, backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden', elevation: 10 },
  modalContent: { padding: 20 },
  modalIconWrap: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginHorizontal: 'auto', marginBottom: 12, alignSelf: 'center' },
  modalTitle: { color: colors.text, textAlign: 'center', marginBottom: 6 },
  modalSub: { color: colors.textSecondary, textAlign: 'center', marginBottom: 16 },
  modalActions: { flexDirection: 'row', gap: 8 },
  modalBtn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  
  sheet: { width: '100%', backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%', elevation: 20 },
  sheetHandle: { width: 36, height: 4, backgroundColor: colors.border, borderRadius: 2, alignSelf: 'center', marginTop: 12 },
  sheetContent: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: Platform.OS === 'ios' ? 34 : 24 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sheetTitle: { color: colors.text },
  sheetCloseBtn: { width: 32, height: 32, backgroundColor: colors.background, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },

  actionItemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  actionRowIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actionRowText: { flex: 1, justifyContent: 'center' },

  methodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  methodTile: { width: '48%', backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: 14, padding: 16, alignItems: 'center' },
  methodTileIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  methodTileTitle: { color: colors.text, marginBottom: 2 },
  methodTileSub: { color: colors.textSecondary, textAlign: 'center' },
  methodTileTag: { backgroundColor: colors.surfaceActive, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: 6 },

  securityFooter: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: colors.successSurface, borderRadius: 12, borderWidth: 1, borderColor: colors.successBorder },

  virtualCard: { padding: 20, borderRadius: 16, marginBottom: 20, height: 180, justifyContent: 'space-between' },

  sfRow: { marginBottom: 16 },
  splitRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  sfLabel: { color: colors.textSecondary, letterSpacing: 0.6, marginBottom: 6 },
  sfInput: { backgroundColor: colors.background, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14, color: colors.text },

  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: colors.background, borderRadius: 12, marginBottom: 12, gap: 12 },
  toggleRowText: { flex: 1 },

  suffixChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },
  paymentSourceBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 12, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },

  sheetStickyBottom: { flexDirection: 'row', gap: 8, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
  sheetBtn: { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sheetBtnCancel: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  sheetBtnConfirm: { backgroundColor: colors.surfaceActive },
});
