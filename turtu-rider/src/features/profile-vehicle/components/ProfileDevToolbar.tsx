import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';
import { Icon, RotateCw } from '@/icons';
import { useDispatch } from 'react-redux';
import { setEditMode, setSaveResult } from '../store/ProfileSlice';
import { useUpdateDocumentStatusMutation } from '../services/ProfileApi';
import { useToast } from '@/components/ui/toast/ToastContext';

type Scenario = 'view' | 'edit-contact' | 'edit-vehicle' | 'doc-expiring' | 'saved' | 'resubmit';

export const ProfileDevToolbar = () => {
  const dispatch = useDispatch();
  const { show } = useToast();
  const [updateDocStatus] = useUpdateDocumentStatusMutation();
  const [active, setActive] = React.useState<Scenario>('view');

  const handleScenario = async (scenario: Scenario) => {
    setActive(scenario);
    dispatch(setSaveResult(null));
    
    switch (scenario) {
      case 'view':
        dispatch(setEditMode(null));
        await updateDocStatus({ doc: 'drivingLicense', status: 'verified', meta: 'Valid till Mar 2031' }).unwrap();
        break;
      case 'edit-contact':
        dispatch(setEditMode('personal'));
        show('Edit your contact — no approval needed');
        break;
      case 'edit-vehicle':
        dispatch(setEditMode('vehicle'));
        show('Vehicle edits need admin approval', 'warning');
        break;
      case 'doc-expiring':
        await updateDocStatus({ doc: 'drivingLicense', status: 'expiring', meta: 'Expires in 18 days · Mar 2026' }).unwrap();
        show('Your DL is expiring — re-upload soon', 'error');
        break;
      case 'saved':
        dispatch(setEditMode(null));
        dispatch(setSaveResult('saved'));
        show('Saved', 'success');
        break;
      case 'resubmit':
        dispatch(setEditMode(null));
        dispatch(setSaveResult('resubmit'));
        show('Sent to admin for re-approval', 'warning');
        break;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.actionsRow}>
        <ThemedText style={styles.actionsLabel}>SCENARIOS</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <ScenarioBtn 
            label="👤 View profile" 
            isActive={active === 'view'} 
            onPress={() => handleScenario('view')} 
          />
          <ScenarioBtn 
            label="✏️ Edit contact" 
            isActive={active === 'edit-contact'} 
            onPress={() => handleScenario('edit-contact')} 
          />
          <ScenarioBtn 
            label="🛵 Edit vehicle (re-approval)" 
            isActive={active === 'edit-vehicle'} 
            type="warn"
            onPress={() => handleScenario('edit-vehicle')} 
          />
          <ScenarioBtn 
            label="⚠️ DL expiring" 
            isActive={active === 'doc-expiring'} 
            type="warn"
            onPress={() => handleScenario('doc-expiring')} 
          />
          <ScenarioBtn 
            label="✅ Saved (no approval)" 
            isActive={active === 'saved'} 
            onPress={() => handleScenario('saved')} 
          />
          <ScenarioBtn 
            label="⏳ Sent for re-approval" 
            isActive={active === 'resubmit'} 
            type="warn"
            onPress={() => handleScenario('resubmit')} 
          />
        </ScrollView>
        <TouchableOpacity style={styles.replayBtn} onPress={() => handleScenario(active)}>
          <Icon icon={RotateCw} size={11.5} color={palette.amber} />
          <ThemedText style={styles.replayBtnText}>Restart</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ScenarioBtn = ({ label, isActive, type = 'default', onPress }: any) => {
  return (
    <TouchableOpacity 
      style={[
        styles.btn, 
        isActive && styles.btnActive, 
        isActive && type === 'warn' && styles.btnWarnActive,
        isActive && type === 'danger' && styles.btnDangerActive
      ]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <ThemedText style={[
        styles.btnText, 
        isActive && styles.btnTextActive,
        isActive && type === 'warn' && styles.btnTextWarnActive
      ]}>
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.darkSurface,
    borderColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    padding: 10,
    paddingHorizontal: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionsLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 1,
    marginRight: 6,
  },
  scrollContent: {
    flexGrow: 1,
    gap: 8,
    paddingRight: 10,
  },
  btn: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  btnActive: {
    backgroundColor: palette.forest,
    borderColor: palette.forest,
  },
  btnWarnActive: {
    backgroundColor: palette.gold,
    borderColor: palette.gold,
  },
  btnDangerActive: {
    backgroundColor: palette.danger,
    borderColor: palette.danger,
  },
  btnText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11.5,
    color: 'rgba(255,255,255,0.7)',
  },
  btnTextActive: {
    color: 'white',
  },
  btnTextWarnActive: {
    color: palette.midnight,
  },
  replayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,192,31,0.12)',
    borderColor: 'rgba(255,192,31,0.3)',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 12,
    gap: 6,
  },
  replayBtnText: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 11.5,
    color: palette.amber,
  },
});
