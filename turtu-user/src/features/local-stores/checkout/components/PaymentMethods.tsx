import { useState } from 'react';
import { View, Pressable, StyleSheet, TextInput } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, IndianRupee, CreditCard, Wallet, Store, AlertCircle, ShieldCheck } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

export type PaymentMethod = 'upi' | 'card' | 'wallet' | 'netbanking' | 'cod';

type PaymentMethodsProps = {
  selectedPay: PaymentMethod;
  onSelectPay: (pay: PaymentMethod) => void;
  totalStores: number;
};

export function PaymentMethods({ selectedPay, onSelectPay, totalStores }: PaymentMethodsProps) {
  const theme = useTheme();
  const [isCodExpanded, setIsCodExpanded] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    const truncated = cleaned.slice(0, 16);
    const matches = truncated.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : truncated;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    const truncated = cleaned.slice(0, 4);
    if (truncated.length > 2) {
      setExpiry(`${truncated.slice(0, 2)}/${truncated.slice(2)}`);
    } else {
      setExpiry(truncated);
    }
  };

  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    setCvv(cleaned);
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionTitle}>
        <ThemedText style={[styles.sectionTitleText, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, color: theme.palette.forest }}>One</ThemedText> payment for all stores
        </ThemedText>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>

        {/* UPI */}
        <Pressable
          style={({ pressed }) => [
            styles.payRow,
            { borderColor: selectedPay === 'upi' ? theme.palette.forest : theme.colors.border },
            selectedPay === 'upi' && { backgroundColor: theme.palette.frost },
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => onSelectPay('upi')}
        >
          <View style={[styles.payRadio, { borderColor: selectedPay === 'upi' ? theme.palette.forest : theme.colors.border }]}>
            {selectedPay === 'upi' && <View style={[styles.payRadioDot, { backgroundColor: theme.palette.forest }]} />}
          </View>
          <View style={[styles.payIcon, { backgroundColor: '#6E5BC5' }]}>
            <ThemedText style={{ color: 'white', fontSize: 11, fontWeight: '700' }}>UPI</ThemedText>
          </View>
          <View style={styles.payText}>
            <View style={styles.payTitleRow}>
              <ThemedText variant="smallStrong" style={{ color: selectedPay === 'upi' ? theme.palette.pine : theme.colors.text }}>UPI</ThemedText>
              <View style={[styles.payTag, { backgroundColor: theme.palette.amber }]}>
                <ThemedText style={{ color: theme.colors.background, fontSize: 8.5, fontWeight: '700', letterSpacing: 0.6 }}>FASTEST</ThemedText>
              </View>
            </View>
            <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
              <ThemedText variant="microStrong" color="text">9876543210@paytm</ThemedText> · GPay, PhonePe, Paytm
            </ThemedText>
          </View>
        </Pressable>

        {/* CARD */}
        <Pressable
          style={({ pressed }) => [
            styles.payRow,
            { borderColor: selectedPay === 'card' ? theme.palette.forest : theme.colors.border },
            selectedPay === 'card' && { backgroundColor: theme.palette.frost },
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => onSelectPay('card')}
        >
          <View style={[styles.payRadio, { borderColor: selectedPay === 'card' ? theme.palette.forest : theme.colors.border }]}>
            {selectedPay === 'card' && <View style={[styles.payRadioDot, { backgroundColor: theme.palette.forest }]} />}
          </View>
          <View style={[styles.payIcon, { backgroundColor: theme.colors.text }]}>
            <Icon icon={CreditCard} size={16} color="white" strokeWidth={2.4} />
          </View>
          <View style={styles.payText}>
            <ThemedText variant="smallStrong" style={{ color: selectedPay === 'card' ? theme.palette.pine : theme.colors.text }}>Credit / Debit Card</ThemedText>
            <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
              Visa, Mastercard, RuPay, Amex
            </ThemedText>
          </View>
        </Pressable>

        {/* Card Form inside (shown if selected) */}
        {selectedPay === 'card' && (
          <View style={[styles.cardForm, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.cardInputWrap, { borderColor: theme.colors.border }]}>
              <ThemedText style={styles.cardInputLabel}>NUMBER</ThemedText>
              <TextInput
                style={[styles.cardInput, { color: theme.colors.text }]}
                placeholder="•••• •••• •••• ••••"
                placeholderTextColor={theme.colors.textSecondary}
                maxLength={19}
                keyboardType="number-pad"
                value={cardNumber}
                onChangeText={handleCardNumberChange}
              />
            </View>
            <View style={styles.cardFormRow}>
              <View style={[styles.cardInputWrap, { borderColor: theme.colors.border, flex: 1 }]}>
                <ThemedText style={styles.cardInputLabel}>EXP</ThemedText>
                <TextInput
                  style={[styles.cardInput, { color: theme.colors.text }]}
                  placeholder="MM/YY"
                  placeholderTextColor={theme.colors.textSecondary}
                  maxLength={5}
                  keyboardType="number-pad"
                  value={expiry}
                  onChangeText={handleExpiryChange}
                />
              </View>
              <View style={[styles.cardInputWrap, { borderColor: theme.colors.border, flex: 1 }]}>
                <ThemedText style={styles.cardInputLabel}>CVV</ThemedText>
                <TextInput
                  style={[styles.cardInput, { color: theme.colors.text }]}
                  placeholder="•••"
                  placeholderTextColor={theme.colors.textSecondary}
                  maxLength={4}
                  secureTextEntry
                  keyboardType="number-pad"
                  value={cvv}
                  onChangeText={handleCvvChange}
                />
              </View>
            </View>
            <View style={styles.cardSecure}>
              <Icon icon={ShieldCheck} size={11} color={theme.palette.forest} strokeWidth={2.4} />
              <ThemedText style={{ fontSize: 10, color: theme.colors.textSecondary, flex: 1 }}>PCI-DSS encrypted · Card never stored on servers</ThemedText>
            </View>
          </View>
        )}

        {/* WALLET */}
        <Pressable
          style={({ pressed }) => [
            styles.payRow,
            { borderColor: selectedPay === 'wallet' ? theme.palette.forest : theme.colors.border },
            selectedPay === 'wallet' && { backgroundColor: theme.palette.frost },
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => onSelectPay('wallet')}
        >
          <View style={[styles.payRadio, { borderColor: selectedPay === 'wallet' ? theme.palette.forest : theme.colors.border }]}>
            {selectedPay === 'wallet' && <View style={[styles.payRadioDot, { backgroundColor: theme.palette.forest }]} />}
          </View>
          <View style={[styles.payIcon, { backgroundColor: theme.palette.pine }]}>
            <Icon icon={Wallet} size={16} color="white" strokeWidth={2.4} />
          </View>
          <View style={styles.payText}>
            <ThemedText variant="smallStrong" style={{ color: selectedPay === 'wallet' ? theme.palette.pine : theme.colors.text }}>LocalBites Wallet</ThemedText>
            <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
              Balance <ThemedText variant="microStrong" color="text">₹450</ThemedText> · Insufficient
            </ThemedText>
          </View>
        </Pressable>

        {/* NETBANKING */}
        <Pressable
          style={({ pressed }) => [
            styles.payRow,
            { borderColor: selectedPay === 'netbanking' ? theme.palette.forest : theme.colors.border },
            selectedPay === 'netbanking' && { backgroundColor: theme.palette.frost },
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => onSelectPay('netbanking')}
        >
          <View style={[styles.payRadio, { borderColor: selectedPay === 'netbanking' ? theme.palette.forest : theme.colors.border }]}>
            {selectedPay === 'netbanking' && <View style={[styles.payRadioDot, { backgroundColor: theme.palette.forest }]} />}
          </View>
          <View style={[styles.payIcon, { backgroundColor: theme.palette.gold }]}>
            <Icon icon={Store} size={16} color={theme.colors.background} strokeWidth={2.4} />
          </View>
          <View style={styles.payText}>
            <ThemedText variant="smallStrong" style={{ color: selectedPay === 'netbanking' ? theme.palette.pine : theme.colors.text }}>Net Banking</ThemedText>
            <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
              HDFC, ICICI, SBI, Axis, Kotak + 38 more
            </ThemedText>
          </View>
        </Pressable>

        {/* COD */}
        {totalStores > 1 ? (
          <>
            <Pressable
              style={[styles.payRow, { borderColor: theme.colors.border, backgroundColor: theme.colors.background, opacity: 0.6 }]}
              onPress={() => setIsCodExpanded(!isCodExpanded)}
            >
              <View style={[styles.payRadio, { borderColor: theme.colors.border }]} />
              <View style={[styles.payIcon, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border }]}>
                <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 11, fontWeight: '700' }}>COD</ThemedText>
              </View>
              <View style={styles.payText}>
                <View style={styles.payTitleRow}>
                  <ThemedText variant="smallStrong" color="textSecondary">Cash on Delivery</ThemedText>
                  <View style={[styles.payTag, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border }]}>
                    <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 8.5, fontWeight: '700', letterSpacing: 0.6 }}>UNAVAILABLE</ThemedText>
                  </View>
                </View>
                <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
                  Not allowed for multi-store orders
                </ThemedText>
              </View>
            </Pressable>
            {isCodExpanded && (
              <View style={[styles.codAlert, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
                <View style={{ paddingTop: 5, paddingLeft: 5 }}>
                  <Icon icon={AlertCircle} size={18} color={theme.colors.danger} strokeWidth={3} />
                </View>
                <ThemedText style={{ color: theme.colors.danger, fontSize: 11, lineHeight: 16, flex: 1 }}>
                  <ThemedText style={{ fontWeight: '700', color: theme.colors.danger, fontSize: 11 }}>COD not available</ThemedText> when ordering from multiple stores. Each store's payment is settled via the app, so we can't accept cash for split orders.
                </ThemedText>
              </View>
            )}
          </>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.payRow,
              { borderColor: selectedPay === 'cod' ? theme.palette.forest : theme.colors.border },
              selectedPay === 'cod' && { backgroundColor: theme.palette.frost },
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => onSelectPay('cod')}
          >
            <View style={[styles.payRadio, { borderColor: selectedPay === 'cod' ? theme.palette.forest : theme.colors.border }]}>
              {selectedPay === 'cod' && <View style={[styles.payRadioDot, { backgroundColor: theme.palette.forest }]} />}
            </View>
            <View style={[styles.payIcon, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border }]}>
              <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 11, fontWeight: '700' }}>COD</ThemedText>
            </View>
            <View style={styles.payText}>
              <ThemedText variant="smallStrong" style={{ color: selectedPay === 'cod' ? theme.palette.pine : theme.colors.text }}>Cash on Delivery</ThemedText>
              <ThemedText variant="micro" color="textSecondary" style={styles.paySub}>
                Pay cash to the delivery partner
              </ThemedText>
            </View>
          </Pressable>
        )}


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.cardLg,
    padding: spacing.md,
  },
  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderRadius: radii.md,
    marginBottom: 8,
  },
  payRadio: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  payRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  payIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payText: {
    flex: 1,
  },
  payTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  payTag: {
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 3,
  },
  paySub: {
    marginTop: 2,
  },
  cardForm: {
    marginTop: 2,
    marginBottom: 10,
    padding: 12,
    borderRadius: radii.md,
  },
  cardInputWrap: {
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardInputLabel: {
    fontSize: 9,
    letterSpacing: 0.6,
    fontWeight: '700',
    color: '#888',
  },
  cardInput: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 0.4,
    padding: 0,
  },
  cardFormRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cardSecure: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  codAlert: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderWidth: 1,
    borderRadius: radii.md,
    padding: 2,
    marginTop: -2,
    marginBottom: 10,
    marginLeft: 2,
    marginRight: 2,
  },
});
