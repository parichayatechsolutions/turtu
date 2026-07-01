import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform, Alert, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { RootState, AppDispatch } from '@/store';
import { setEditMode, setSaveResult, clearSaveResult } from '../store/ProfileSlice';
import { useGetProfileQuery, useUpdatePersonalDetailsMutation, useUpdateVehicleDetailsMutation, useUpdateDocumentStatusMutation } from '../services/ProfileApi';
import { useToast } from '@/components/ui/toast/ToastContext';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Camera, Image as ImageIcon, ChevronRight } from '@/icons';

// Components
import { ProfileHero } from '../components/ProfileHero';
import { PersonalDetailsCard } from '../components/PersonalDetailsCard';
import { KycDocumentsCard } from '../components/KycDocumentsCard';
import { VehicleDetailsCard } from '../components/VehicleDetailsCard';
import { SettingsList } from '../components/SettingsList';
import { ApprovalBanner } from '../components/ApprovalBanner';
import { EditBottomBar } from '../components/EditBottomBar';
import { ResultOverlay } from '../components/ResultOverlay';

export const ProfileScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const { show } = useToast();

  const { editMode, saveResult } = useSelector((state: RootState) => state.profile);
  
  const { data: profile, isLoading } = useGetProfileQuery();
  const [updatePersonalDetails, { isLoading: isSavingPersonal }] = useUpdatePersonalDetailsMutation();
  const [updateVehicleDetails, { isLoading: isSavingVehicle }] = useUpdateVehicleDetailsMutation();
  const [updateDocumentStatus] = useUpdateDocumentStatusMutation();

  const isSaving = isSavingPersonal || isSavingVehicle;

  const [editVal, setEditVal] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [activePersonalField, setActivePersonalField] = useState<'phone' | 'emergency' | null>(null);
  const [reuploadDoc, setReuploadDoc] = useState<'aadhaar' | 'drivingLicense' | 'vehicleRc' | null>(null);

  const handleEditField = (field: 'phone' | 'emergency' | 'vehicle') => {
    if (!profile) return;
    if (field === 'phone') {
      setEditVal('');
      setActivePersonalField('phone');
    }
    if (field === 'emergency') {
      setEditVal('');
      setActivePersonalField('emergency');
    }
    if (field === 'vehicle') {
      setEditVal(profile.vehicle.registration);
      setActivePersonalField(null);
    }
    
    dispatch(setEditMode(field === 'vehicle' ? 'vehicle' : 'personal'));
  };

  const handleEditValueChange = (val: string) => {
    if (editMode === 'personal') {
      let numericVal = val.replace(/[^0-9]/g, '');
      setPhoneError(null);
      
      if (numericVal.length > 0) {
        const firstDigit = parseInt(numericVal.charAt(0), 10);
        if (firstDigit < 6) {
          setPhoneError('Please enter a valid number');
        }
      }
      setEditVal(numericVal);
    } else {
      setEditVal(val);
    }
  };

  const handleCancelEdit = () => {
    dispatch(setEditMode(null));
    setActivePersonalField(null);
    setPhoneError(null);
    setEditVal('');
  };

  const handleSaveEdit = async () => {
    if (!profile || !editMode) return;
    
    try {
      if (editMode === 'personal') {
        if (editVal === profile.phone && editVal !== profile.emergencyContactPhone) {
          show('Emergency contact cannot be your primary number.', 'error');
          return;
        }
        
        await updatePersonalDetails({
          phone: activePersonalField === 'phone' ? editVal : profile.phone,
          emergencyName: profile.emergencyContactName,
          emergencyPhone: activePersonalField === 'emergency' ? editVal : profile.emergencyContactPhone,
        }).unwrap();
        
        dispatch(setSaveResult('saved'));
      } else {
        await updateVehicleDetails({ registration: editVal }).unwrap();
        dispatch(setSaveResult('resubmit'));
      }
      dispatch(setEditMode(null));
    } catch (err) {
      show('Failed to save changes.', 'error');
    }
  };

  const handleImagePick = async (method: 'camera' | 'gallery') => {
    if (!reuploadDoc) return;
    const doc = reuploadDoc;

    try {
      let result;
      if (method === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          show('Camera permission is required to take a photo', 'error');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          quality: 0.8,
        });
      } else {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          show('Gallery permission is required to select a photo', 'error');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          quality: 0.8,
        });
      }

      // Close the bottom sheet after the picker resolves
      setReuploadDoc(null);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        show('Uploading document...');
        
        await updateDocumentStatus({ 
          doc, 
          status: 'pending', 
          meta: 'Pending verification' 
        }).unwrap();
        
        show('Document sent for verification!', 'success');
      }
    } catch (error) {
      setReuploadDoc(null);
      show('Failed to pick image. Please try again.', 'error');
    }
  };

  const handleReupload = (doc: 'aadhaar' | 'drivingLicense' | 'vehicleRc') => {
    setReuploadDoc(doc);
  };

  const handleSettingsPress = (item: string) => {
    if (item === 'logout') {
      show('Logging out...', 'error');
    } else {
      show(`Opening ${item}...`);
    }
  };

  if (isLoading || !profile) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.palette.paper }]}>
        <ActivityIndicator size="large" color={palette.forest} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.palette.paper }]}>
      <ProfileHero 
        initials={profile.firstName.charAt(0) + profile.lastName.charAt(0)}
        name={`${profile.firstName} ${profile.lastName}`}
        rating={profile.rating}
        partnerLevel={profile.partnerLevel}
        onBack={() => router.replace('/(app)/(tabs)')}
      />
      
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <ScrollView 
          style={styles.scroll} 
          contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 100 }}
          showsVerticalScrollIndicator={false}
        >
          {editMode === 'vehicle' && <ApprovalBanner />}
          
          <PersonalDetailsCard 
            name={`${profile.firstName} ${profile.lastName}`}
            phone={profile.phone}
            emergencyContactName={profile.emergencyContactName}
            emergencyContactPhone={profile.emergencyContactPhone}
            onEditField={handleEditField}
            editingField={editMode === 'personal' ? activePersonalField : null}
            editValue={editVal}
            onEditValueChange={handleEditValueChange}
            phoneError={phoneError}
          />
          
          <KycDocumentsCard 
            aadhaar={profile.documents.aadhaar}
            drivingLicense={profile.documents.drivingLicense}
            vehicleRc={profile.documents.vehicleRc}
            onReupload={handleReupload}
          />
          
          <VehicleDetailsCard 
            typeModel={`${profile.vehicle.type} · ${profile.vehicle.model}`}
            registration={profile.vehicle.registration}
            onEdit={() => handleEditField('vehicle')}
            isEditing={editMode === 'vehicle'}
            editValue={editVal}
            onEditValueChange={handleEditValueChange}
          />
          
          <SettingsList onPressItem={handleSettingsPress} />
        </ScrollView>

        {editMode && (
          <EditBottomBar 
            onCancel={handleCancelEdit}
            onSave={handleSaveEdit}
            isSaving={isSaving}
            saveEnabled={editVal.length === 10 && !phoneError}
          />
        )}
      </KeyboardAvoidingView>

      {saveResult && (
        <ResultOverlay type={saveResult} onDone={() => dispatch(clearSaveResult())} />
      )}
      {/* Re-upload Document Sheet */}
      <BottomSheet
        visible={!!reuploadDoc}
        onClose={() => setReuploadDoc(null)}
        title="Change document photo"
      >
        <TouchableOpacity style={styles.photoOption} onPress={() => handleImagePick('camera')} activeOpacity={0.7}>
          <LinearGradient colors={[palette.steel, palette.midnight]} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.photoOptionIcon}>
            <Icon icon={Camera} size={18} color="white" strokeWidth={2} />
          </LinearGradient>
          <View style={styles.photoOptionText}>
            <ThemedText style={styles.photoOptionTitle}>Take photo</ThemedText>
            <ThemedText style={styles.photoOptionSub}>Use camera</ThemedText>
          </View>
          <Icon icon={ChevronRight} size={16} color={palette.slate} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.photoOption} onPress={() => handleImagePick('gallery')} activeOpacity={0.7}>
          <LinearGradient colors={[palette.forest, palette.pine]} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.photoOptionIcon}>
            <Icon icon={ImageIcon} size={18} color="white" strokeWidth={2} />
          </LinearGradient>
          <View style={styles.photoOptionText}>
            <ThemedText style={styles.photoOptionTitle}>Upload from gallery</ThemedText>
            <ThemedText style={styles.photoOptionSub}>Choose existing photo</ThemedText>
          </View>
          <Icon icon={ChevronRight} size={16} color={palette.slate} />
        </TouchableOpacity>
      </BottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  photoOptionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOptionText: {
    flex: 1,
  },
  photoOptionTitle: {
    fontSize: 13,
    fontFamily: 'DMSans_700Bold',
    color: palette.midnight,
  },
  photoOptionSub: {
    fontSize: 10.5,
    fontFamily: 'DMSans_400Regular',
    color: palette.slate,
    marginTop: 2,
  },
});
