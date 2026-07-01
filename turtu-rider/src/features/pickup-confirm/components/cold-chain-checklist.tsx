import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Snowflake, Check } from '@/icons';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleColdChainStep, selectCheckedColdChainMap } from '../store/pickup-slice';
import { ColdChainStep } from '../types/pickup-types';

interface ColdChainChecklistProps {
  steps: ColdChainStep[];
  disabled?: boolean;
}

export function ColdChainChecklist({ steps, disabled }: ColdChainChecklistProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const checkedMap = useAppSelector(selectCheckedColdChainMap);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <View style={[styles.iconBox, { backgroundColor: theme.colors.bgCoffee }]}>
          <Icon icon={Snowflake} size={18} color="info" />
        </View>
        <View style={styles.flex1}>
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.surfaceInverse }}>Keep these items cold</ThemedText>
          <ThemedText variant="caption" color="textSecondary">Use the insulated bag — confirm each step</ThemedText>
        </View>
      </View>

      {steps.map((step) => {
        const isChecked = !!checkedMap[step.id];
        return (
          <TouchableOpacity
            key={step.id}
            activeOpacity={0.7}
            disabled={disabled}
            onPress={() => dispatch(toggleColdChainStep(step.id))}
            style={styles.line}
          >
            <View style={[
              styles.check,
              { borderColor: isChecked ? theme.colors.info : theme.colors.border },
              isChecked && { backgroundColor: theme.colors.info }
            ]}>
              {isChecked && <Icon icon={Check} size={12} color="primaryOn" />}
            </View>
            <ThemedText variant="body" style={{ color: theme.colors.surfaceInverse, marginLeft: 10 }}>
              {step.label}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex1: { flex: 1 },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },
  check: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
