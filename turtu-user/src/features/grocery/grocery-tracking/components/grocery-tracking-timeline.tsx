import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, AlertCircle, FileText, Package, Truck, Home } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface TimelineProps {
  phase: GroceryTrackingPhase;
  subStatusMsg?: string;
  substitutionSummary?: { type: 'applied' | 'declined', text: string, refundText: string, amountString?: string } | null;
}

import { useAppSelector } from '@/store/hooks';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

export function GroceryTrackingTimeline({ phase, subStatusMsg, substitutionSummary }: TimelineProps) {
  const theme = useTheme();
  const bill = useAppSelector(selectGroceryBillBreakdown);

  const getPhaseIndex = () => {
    switch(phase) {
      case 'confirmed': return 0;
      case 'packing':
      case 'action-needed':
      case 'updated':
      case 'declined': return 1;
      case 'out-for-delivery': return 2;
      case 'delivered': return 3;
      case 'cancelled': return 0;
      default: return 0;
    }
  };

  const currentIndex = getPhaseIndex();
  const isCancelled = phase === 'cancelled';

  const itemCount = bill.itemCount || 0;
  const totalWeightGrams = bill.totalWeightGrams || 0;
  const weightString = totalWeightGrams > 0 
    ? (totalWeightGrams >= 1000 ? `${(totalWeightGrams / 1000).toFixed(1)} kg` : `${totalWeightGrams} g`)
    : '';

  const getStep1Desc = () => {
    if (isCancelled) return 'Order received and confirmed.';
    return 'We received your order and will start packing shortly.';
  };

  const getStep2Desc = () => {
    if (subStatusMsg) return subStatusMsg;
    if (currentIndex > 1) return 'Picked, weighed and cold-chain packed.';
    if (currentIndex === 1) return 'Picking, weighing and cold-chain packing your items now.';
    return 'Picking, weighing and cold-chain packing your items.';
  };

  const getStep3Desc = () => {
    if (currentIndex === 3) return 'Vinay R. picked up your order.';
    if (currentIndex === 2) return 'Vinay R. picked up your order on Honda Activa.';
    return 'Vinay R. will drop your order to your door.';
  };

  const getStep4Desc = () => {
    if (currentIndex === 3) return 'Delivered to Koramangala 1st Block · 26 min total';
    return 'Your groceries will arrive at Koramangala 1st Block.';
  };

  const milestones = [
    { title: 'Order Confirmed', time: `9:42 AM · ${itemCount} items${weightString ? ` · ${weightString}` : ''}`, desc: getStep1Desc(), icon: FileText },
    { title: 'Packing your order', time: currentIndex >= 1 && !isCancelled ? '9:45 AM' : 'Pending', desc: getStep2Desc(), icon: Package },
    { title: 'Out for delivery', time: currentIndex >= 2 && !isCancelled ? '9:58 AM' : 'Pending', desc: getStep3Desc(), icon: Truck },
    { title: 'Delivered', time: currentIndex >= 3 && !isCancelled ? '10:08 AM' : 'Pending', desc: getStep4Desc(), icon: Home },
  ];

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.backdrop }]}>
      <View style={styles.titleRow}>
        <ThemedText style={[styles.title, { color: theme.colors.text }]}>Order timeline</ThemedText>
        <Pressable hitSlop={8}>
          <ThemedText style={[styles.titleLink, { color: theme.colors.primary }]}>View all</ThemedText>
        </Pressable>
      </View>

      <View>
        {milestones.map((m, idx) => {
          const isCompleted = idx < currentIndex;
          const isActive = idx === currentIndex && !isCancelled;
          const isCancelledNode = isCancelled && idx === 1;

          let iconColor = theme.colors.textSecondary;
          let dotStyle: any = [styles.dot, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }];
          
          if (isCompleted) {
            dotStyle = [styles.dot, { backgroundColor: theme.colors.success, borderColor: theme.colors.success }];
            iconColor = theme.colors.primaryOn;
          } else if (isActive) {
            dotStyle = [styles.dot, styles.dotActive, { backgroundColor: theme.colors.text, borderColor: theme.colors.text, shadowColor: theme.colors.backdrop }];
            iconColor = theme.colors.primaryOn;
          } else if (isCancelledNode) {
            dotStyle = [styles.dot, { backgroundColor: theme.colors.danger, borderColor: theme.colors.danger }];
            iconColor = theme.colors.primaryOn;
          }

          const dotContent = <Icon icon={isCancelledNode ? AlertCircle : m.icon} size={14} color={iconColor as any} />;

          const isLast = idx === milestones.length - 1;
          const isFaded = isCancelled && idx >= 2;

          return (
            <View key={idx} style={[styles.step, isFaded && { opacity: 0.4 }]}>
              {!isLast && (
                <View style={[styles.line, { backgroundColor: theme.colors.border }, (isCompleted || isActive) && { backgroundColor: theme.colors.success }]} />
              )}
              
              <View style={styles.dotContainer}>
                <View style={dotStyle as any}>{dotContent}</View>
              </View>

              <View style={styles.content}>
                <ThemedText style={[styles.stepTitle, { color: theme.colors.textSecondary }, (isCompleted || isActive) && { color: theme.colors.text }]}>
                  {m.title}
                </ThemedText>

                {!isCancelledNode && m.time && (
                  <ThemedText style={[styles.stepTime, { color: theme.colors.textSecondary }, isActive && { color: theme.colors.success, fontWeight: '700' }]}>
                    {m.time}
                  </ThemedText>
                )}
                {isCancelledNode && <ThemedText style={[styles.stepTime, { color: theme.colors.textSecondary }]}>Cancelled before packing started</ThemedText>}

                {isActive && (
                  <ThemedText style={[styles.stepDesc, { color: theme.colors.text }]}>{m.desc}</ThemedText>
                )}
                {isCompleted && !isCancelledNode && (
                  <ThemedText style={[styles.stepDesc, { color: theme.colors.textSecondary }]}>{m.desc}</ThemedText>
                )}
                {isCancelledNode && (
                  <ThemedText style={[styles.stepDesc, { color: theme.colors.textSecondary }]}>Order was cancelled at 9:43 AM.</ThemedText>
                )}

                {/* Sub event inline */}
                {idx === 1 && substitutionSummary && (
                  <View style={[styles.subEvent, { 
                    backgroundColor: substitutionSummary.type === 'declined' ? theme.colors.dangerSurface : theme.colors.successSurface,
                    borderColor: substitutionSummary.type === 'declined' ? theme.colors.dangerBorder : theme.colors.successBorder
                  }]}>
                    <Icon icon={substitutionSummary.type === 'declined' ? AlertCircle : Check} size={12} color={substitutionSummary.type === 'declined' ? theme.colors.danger : theme.colors.success} />
                    <ThemedText style={[styles.subEventText, { color: substitutionSummary.type === 'declined' ? theme.colors.danger : theme.colors.success }]} numberOfLines={2}>
                      <ThemedText style={{ fontWeight: '700', color: substitutionSummary.type === 'declined' ? theme.colors.danger : theme.colors.success }}>
                        {substitutionSummary.type === 'declined' ? '1 item removed' : '1 substitution'}
                      </ThemedText>
                      {' · '}
                      {substitutionSummary.text}
                      {substitutionSummary.amountString && (
                        <ThemedText style={{ fontWeight: '700', color: substitutionSummary.type === 'declined' ? theme.colors.danger : theme.colors.success }}>
                          {' · '}{substitutionSummary.amountString}
                        </ThemedText>
                      )}
                    </ThemedText>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
  },
  titleLink: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  step: {
    flexDirection: 'row',
    paddingBottom: 16,
    position: 'relative',
  },
  line: {
    position: 'absolute',
    left: 13,
    top: 28,
    bottom: 0,
    width: 2,
  },
  dotContainer: {
    width: 28,
    alignItems: 'center',
    marginRight: 12,
    zIndex: 1,
  },
  dot: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  content: {
    flex: 1,
    paddingTop: 2,
  },
  stepTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  stepTime: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  stepDesc: {
    fontSize: 11,
    lineHeight: 15,
    marginTop: 4,
  },
  subEvent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: 8,
  },
  subEventText: {
    fontSize: 11,
    lineHeight: 15,
    flex: 1,
  }
});
