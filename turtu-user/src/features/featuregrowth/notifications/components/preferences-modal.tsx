import { useState, useEffect } from 'react';
import { Modal, StyleSheet, View, Pressable, Switch, ScrollView } from 'react-native';
import { useTheme } from '@/theme';
import { Card, Stack, Row, Divider } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon, X, Bell, Mail, MessageSquare, Phone } from '@/icons';
import type { NotificationPreferences } from '../types';

interface PreferencesModalProps {
  visible: boolean;
  onClose: () => void;
  preferences?: NotificationPreferences;
  onSave: (prefs: NotificationPreferences) => void;
}

export function PreferencesModal({
  visible,
  onClose,
  preferences,
  onSave,
}: PreferencesModalProps) {
  const theme = useTheme();

  // Local state for toggles
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  const [sms, setSms] = useState(true);
  const [whatsapp, setWhatsapp] = useState(true);

  const [orders, setOrders] = useState(true);
  const [promotions, setPromotions] = useState(true);
  const [security, setSecurity] = useState(true);

  // Sync state with props when visible
  useEffect(() => {
    if (visible && preferences) {
      setPush(preferences.channels.push);
      setEmail(preferences.channels.email);
      setSms(preferences.channels.sms);
      setWhatsapp(preferences.channels.whatsapp);

      setOrders(preferences.categories.orders);
      setPromotions(preferences.categories.promotions);
      setSecurity(preferences.categories.security);
    }
  }, [visible, preferences]);

  const handleSave = () => {
    onSave({
      channels: { push, email, sms, whatsapp },
      categories: { orders, promotions, security },
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={[styles.sheet, { backgroundColor: theme.colors.surface }]} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <ThemedText variant="h3">Notification Settings</ThemedText>
            <Pressable style={styles.closeBtn} onPress={onClose}>
              <Icon icon={X} size="sm" color="textSecondary" />
            </Pressable>
          </View>

          <Divider />

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Stack gap="lg">
              {/* Channels Section */}
              <Stack gap="sm">
                <ThemedText variant="bodyStrong" color="textSecondary" style={styles.sectionTitle}>
                  Notification Channels
                </ThemedText>

                {!push && (
                  <View style={[styles.warningBanner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
                    <ThemedText variant="caption" style={{ color: theme.colors.danger, fontWeight: '600' }}>
                      ⚠ Push notifications are disabled in your phone settings.
                    </ThemedText>
                  </View>
                )}

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <Row align="center" gap="sm">
                    <Icon icon={Bell} size="sm" color="textSecondary" />
                    <ThemedText variant="body">Push Notifications</ThemedText>
                  </Row>
                  <Switch
                    value={push}
                    onValueChange={setPush}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <Row align="center" gap="sm">
                    <Icon icon={Mail} size="sm" color="textSecondary" />
                    <ThemedText variant="body">Email Alerts</ThemedText>
                  </Row>
                  <Switch
                    value={email}
                    onValueChange={setEmail}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <Row align="center" gap="sm">
                    <Icon icon={MessageSquare} size="sm" color="textSecondary" />
                    <ThemedText variant="body">SMS Notifications</ThemedText>
                  </Row>
                  <Switch
                    value={sms}
                    onValueChange={setSms}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <Row align="center" gap="sm">
                    <Icon icon={Phone} size="sm" color="textSecondary" />
                    <View>
                      <ThemedText variant="body">WhatsApp updates</ThemedText>
                    </View>
                  </Row>
                  <Switch
                    value={whatsapp}
                    onValueChange={setWhatsapp}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>
              </Stack>

              <Divider />

              {/* Categories Section */}
              <Stack gap="sm">
                <ThemedText variant="bodyStrong" color="textSecondary" style={styles.sectionTitle}>
                  Alert Categories
                </ThemedText>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <ThemedText variant="body">Order Updates</ThemedText>
                    <ThemedText variant="caption" color="textSecondary">
                      Order placement, tracking, and delivery status
                    </ThemedText>
                  </View>
                  <Switch
                    value={orders}
                    onValueChange={setOrders}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <ThemedText variant="body">Promotions & Offers</ThemedText>
                    <ThemedText variant="caption" color="textSecondary">
                      Discounts, cashback alerts, and referral bonuses
                    </ThemedText>
                  </View>
                  <Switch
                    value={promotions}
                    onValueChange={setPromotions}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>

                <Row align="center" justify="space-between" style={styles.prefRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <ThemedText variant="body">Account Security</ThemedText>
                    <ThemedText variant="caption" color="textSecondary">
                      2FA codes, address verifications, and KYC renewals
                    </ThemedText>
                  </View>
                  <Switch
                    value={security}
                    onValueChange={setSecurity}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    style={{ transform: [{ scale: 0.8 }] }}
                  />
                </Row>
              </Stack>
            </Stack>
          </ScrollView>

          <View style={styles.footer}>
            <Button
              title="Save Changes"
              onPress={handleSave}
              style={{ backgroundColor: theme.colors.primary, width: '100%' }}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 29, 47, 0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    fontSize: 11,
    marginBottom: 6,
  },
  prefRow: {
    paddingVertical: 6,
  },
  warningBanner: {
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
});
