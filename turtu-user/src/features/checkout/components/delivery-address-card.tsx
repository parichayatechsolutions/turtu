import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, Check, Plus, ChevronRight, Home, Store, Clock, AlertCircle, AlertTriangle, Edit3 } from '@/icons';
import { useTheme } from '@/theme';
import { Address } from '@/features/checkout/types';
import { MOCK_ADDRESSES } from '@/features/checkout/constants';
import { useRouter } from 'expo-router';

type Props = {
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
};

export function DeliveryAddressCard({ selectedAddressId, onSelectAddress }: Props) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: 16 }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={MapPin} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text" style={{ fontWeight: '900' }}>Deliver to</ThemedText>
      </Row>

      {MOCK_ADDRESSES.map(addr => {
        const isSelected = selectedAddressId === addr.id;
        
        let TypeIcon = Home;
        let typeColor = theme.colors.success;
        
        if (addr.type === 'work') {
          TypeIcon = Store;
          typeColor = theme.colors.info;
        } else if (addr.type === 'other') {
          TypeIcon = Clock;
          typeColor = theme.colors.warning;
        }

        const commaIndex = addr.details.indexOf(',');
        const boldPart = commaIndex !== -1 ? addr.details.substring(0, commaIndex) : addr.details;
        const normalPart = commaIndex !== -1 ? addr.details.substring(commaIndex) : '';

        return (
          <Pressable
            key={addr.id}
            onPress={() => onSelectAddress(addr.id)}
            style={[
              styles.addressRow,
              { borderColor: isSelected ? theme.colors.primary : theme.colors.border, backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface }
            ]}
          >
            <Row align="flex-start" gap="md">
              <View style={[styles.radio, { borderColor: isSelected ? theme.colors.primary : theme.colors.border, backgroundColor: isSelected ? theme.colors.primary : theme.colors.background }]}>
                {isSelected && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.primaryOn }} />}
              </View>
              <View style={{ flex: 1 }}>
                <Row align="center" gap="sm" style={{ marginBottom: 4 }}>
                  <Row align="center" gap="xs">
                    <Icon icon={TypeIcon} size={12} color={typeColor} />
                    <ThemedText variant="caption" style={{ color: typeColor, fontWeight: '700', textTransform: 'uppercase' }}>{addr.label}</ThemedText>
                  </Row>
                  {addr.id === '1' && (
                    <View style={{ backgroundColor: theme.colors.surfaceInverse, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                      <ThemedText variant="caption" style={{ color: theme.colors.textOnDark, fontWeight: '700', fontSize: 10 }}>DEFAULT</ThemedText>
                    </View>
                  )}
                  {addr.isOutOfState && (
                    <View style={{ backgroundColor: theme.colors.danger, paddingHorizontal: 4, borderRadius: 4 }}>
                      <ThemedText variant="caption" style={{ color: theme.colors.textOnDark, fontSize: 9 }}>OUT OF STATE</ThemedText>
                    </View>
                  )}
                </Row>
                <ThemedText variant="small" color="text">
                  <ThemedText variant="small" style={{ fontWeight: '900', color: theme.palette.black }}>{boldPart}</ThemedText>
                  {normalPart}
                </ThemedText>
                <Row align="center" gap="xs" style={{ marginTop: 6 }}>
                  <Icon icon={MapPin} size={14} color={theme.colors.danger} />
                  <ThemedText variant="caption" color="textSecondary">
                    <ThemedText variant="caption" color="text" style={{ fontWeight: '900', color: theme.palette.black }}>{addr.distanceKm} km</ThemedText> from restaurant
                  </ThemedText>
                </Row>
                
                {isSelected && addr.distanceKm > 12.0 && (
                  <Row align="center" gap="xs" style={{ marginTop: 8, backgroundColor: theme.colors.dangerSurface, padding: 8, borderRadius: 6 }}>
                    <Icon icon={AlertCircle} size={14} color={theme.colors.danger} />
                    <ThemedText variant="caption" style={{ color: theme.colors.danger, flex: 1, fontWeight: '600' }}>Outside delivery radius (max 12 km)</ThemedText>
                  </Row>
                )}

                {isSelected && addr.isRestrictedGate && (
                  <Row align="center" gap="xs" style={{ marginTop: 8, backgroundColor: theme.colors.warningSurface, padding: 6, borderRadius: 6 }}>
                    <Icon icon={AlertTriangle} size={14} color={theme.colors.warning} />
                    <ThemedText variant="caption" style={{ color: theme.colors.warning, flex: 1 }}>Restricted gate: instructions needed</ThemedText>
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
                    isDefault: addr.id === '1'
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
            <ThemedText variant="caption" color="textSecondary">Drop a pin on the map to save</ThemedText>
          </View>
          <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
        </Row>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  addressRow: { borderWidth: 1.5, borderRadius: 12, padding: 12, marginBottom: 12 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  addressLabel: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  addAddressBtn: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 12, padding: 12, alignItems: 'center' },
});
