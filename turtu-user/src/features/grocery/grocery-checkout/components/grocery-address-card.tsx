import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, Plus, ChevronRight, Home, Store, Clock, AlertCircle, Edit3 } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectSelectedAddressId, selectIsOutOfRange } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { selectAddress } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import { MOCK_GROCERY_ADDRESSES, MAX_GROCERY_RADIUS_KM } from '@/features/grocery/grocery-checkout/constants';
import { useRouter } from 'expo-router';

export function GroceryAddressCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const selectedAddressId = useAppSelector(selectSelectedAddressId);
  const router = useRouter();

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: spacing.lg }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={MapPin} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text" style={{ fontWeight: '900' }}>Deliver to</ThemedText>
      </Row>

      {MOCK_GROCERY_ADDRESSES.map((addr) => {
        const isSelected = selectedAddressId === addr.id;
        const isOutOfRange = addr.distanceKm > MAX_GROCERY_RADIUS_KM;

        let TypeIcon = Home;
        let typeColor = theme.colors.success;
        let typeBg = theme.colors.successSurface;

        if (addr.type === 'work') {
          TypeIcon = Store;
          typeColor = theme.colors.info;
          typeBg = theme.colors.infoSurface;
        } else if (addr.type === 'other') {
          TypeIcon = Clock;
          typeColor = theme.colors.warning;
          typeBg = theme.colors.warningSurface;
        }

        const commaIndex = addr.details.indexOf(',');
        const boldPart = commaIndex !== -1 ? addr.details.substring(0, commaIndex) : addr.details;
        const normalPart = commaIndex !== -1 ? addr.details.substring(commaIndex) : '';

        return (
          <Pressable
            key={addr.id}
            onPress={() => dispatch(selectAddress(addr.id))}
            style={[
              styles.addressRow,
              {
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface },
            ]}
          >
            <Row align="flex-start" gap="md">
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.background },
                ]}
              >
                {isSelected && (
                  <View style={{ width: 8, height: 8, borderRadius: radii.xs, backgroundColor: theme.colors.primaryOn }} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Row align="center" gap="sm" style={{ marginBottom: spacing.xs }}>
                  <Row align="center" gap="xs">
                    <View style={[styles.labelBadge, { backgroundColor: typeBg }]}>
                      <Row align="center" gap="xs">
                        <Icon icon={TypeIcon} size={10} color={typeColor} />
                        <ThemedText
                          variant="captionStrong" style={{ color: typeColor, textTransform: 'uppercase', fontSize: 10 }}
                        >
                          {addr.label}
                        </ThemedText>
                      </Row>
                    </View>
                  </Row>
                  {addr.id === 'home' && (
                    <View style={{ backgroundColor: theme.colors.surfaceInverse, paddingHorizontal: 6, paddingVertical: 2, borderRadius: radii.xs }}>
                      <ThemedText variant="captionStrong" style={{ color: theme.colors.textOnActive, fontSize: 9 }}>
                        DEFAULT
                      </ThemedText>
                    </View>
                  )}
                </Row>
                <ThemedText variant="small" color="text">
                  <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
                    {boldPart}
                  </ThemedText>
                  {normalPart}
                </ThemedText>
                <Row align="center" gap="xs" style={{ marginTop: 6 }}>
                  <Icon icon={MapPin} size={14} color={theme.colors.danger} />
                  <ThemedText variant="caption" color="textSecondary">
                    <ThemedText variant="caption" color="text" style={{ fontWeight: '900' }}>
                      {addr.distanceKm} km
                    </ThemedText>{' '}
                    from dark store
                  </ThemedText>
                </Row>

                {isSelected && isOutOfRange && (
                  <Row
                    align="center"
                    gap="xs"
                    style={{
                      marginTop: spacing.sm,
                      backgroundColor: theme.colors.dangerSurface,
                      padding: spacing.sm,
                      borderRadius: radii.sm }}
                  >
                    <Icon icon={AlertCircle} size={14} color={theme.colors.danger} />
                    <ThemedText variant="captionStrong" style={{ color: theme.colors.danger, flex: 1 }}>
                      Outside delivery radius (max {MAX_GROCERY_RADIUS_KM} km)
                    </ThemedText>
                  </Row>
                )}
              </View>
              <Pressable
                onPress={() => {
                  const editData = {
                    id: addr.id,
                    type: addr.type,
                    customLabel: addr.type === 'other' ? addr.label : '',
                    fullAddress: addr.details,
                    flat: '',
                    pincode: '',
                    landmark: '',
                    isDefault: addr.id === 'home'
                  };
                  router.push(`/saved-addresses?openEdit=true&editData=${encodeURIComponent(JSON.stringify(editData))}`);
                }}
                hitSlop={10}
                style={({ pressed }) => [{ padding: 6, opacity: pressed ? 0.6 : 1 }]}
              >
                <Icon icon={Edit3} size="sm" color={theme.colors.textSecondary} />
              </Pressable>
            </Row>
          </Pressable>
        );
      })}

      <Pressable 
        style={[styles.addAddressBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
        onPress={() => router.push('/saved-addresses?openAdd=true')}
      >
        <Row align="center" gap="md" style={{ width: '100%' }}>
          <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.surface }]}>
            <Icon icon={Plus} size="sm" color={theme.colors.textSecondary} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodyStrong" color="text">Add new address</ThemedText>
            <ThemedText variant="caption" color="textSecondary">Drop a pin on the map</ThemedText>
          </View>
          <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
        </Row>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  addressRow: { borderWidth: 1.5, borderRadius: radii.card, padding: spacing.md, marginBottom: spacing.sm },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  labelBadge: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.sm },
  addAddressBtn: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: radii.card, padding: spacing.md, alignItems: 'center' } });
