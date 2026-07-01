import { useState, useMemo, useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Lock, Camera, Image as ImageIcon, IdCard, Contact, CarFront, FileText, ArrowRight } from 'lucide-react-native';

import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { useToast } from '@/components/ui/toast';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';

import { OnboardingHeader } from '../components/onboarding-header';
import { DocumentProgressPill } from '../components/document-progress-pill';
import { DocumentCard } from '../components/document-card';
import { DocumentType } from '../types';
import { useUploadDocumentMutation, useSubmitDocumentsMutation } from '../services/onboarding-api';
import { RootState } from '@/store';
import { setDocumentState, updateDocumentState } from '../store/onboarding-slice';

export function DocumentsScreen() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { show } = useToast();

  const docs = useSelector((state: RootState) => state.onboarding.documents);

  const [activeDoc, setActiveDoc] = useState<DocumentType | null>(null);
  const [showSheet, setShowSheet] = useState(false);

  const [uploadDocument] = useUploadDocumentMutation();
  const [submitDocs, { isLoading: isSubmitting }] = useSubmitDocumentsMutation();

  const timers = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  const handleOpenSheet = (type: DocumentType) => {
    setActiveDoc(type);
    setShowSheet(true);
  };

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '1.2 MB'; // Fallback
    const mb = bytes / (1024 * 1024);
    if (mb < 1) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${mb.toFixed(1)} MB`;
  };

  const simulateUpload = async (type: DocumentType, uri: string, source: 'camera' | 'gallery', fileSize: string) => {
    // Start uploading state
    dispatch(setDocumentState({
      type,
      docState: { status: 'uploading', progress: 0, fileName: source === 'camera' ? 'photo.jpg' : 'image.jpg', fileUri: uri, uploadSource: source }
    }));

    // Start progress interval
    let pct = 0;
    timers.current[type] = setInterval(() => {
      pct += Math.floor(Math.random() * 15) + 5;
      if (pct > 90) pct = 90; // hold at 90 until api finishes
      dispatch(updateDocumentState({ type, updates: { progress: pct } }));
    }, 200);

    try {
      const res = await uploadDocument({ type, fileUri: uri }).unwrap();
      clearInterval(timers.current[type]);

      // Simulate specific rejection logic: if DL is uploaded via Camera, reject it.
      if (type === 'DRIVING_LICENCE' && source === 'camera') {
        dispatch(updateDocumentState({
          type,
          updates: { status: 'rejected', rejectReason: 'Image is blurry. Please upload a clearer photo with all corners visible.', uploadSource: source }
        }));
        show('Image blurry — please try again', 'warning');
        return;
      }

      // Complete
      dispatch(updateDocumentState({
        type,
        updates: {
          status: 'uploaded',
          progress: 100,
          fileUri: uri,
          fileName: source === 'camera' ? 'photo.jpg' : 'image.jpg',
          fileSize,
          uploadSource: source,
        }
      }));
      show('Document uploaded successfully', 'success');
    } catch (error) {
      console.log('Upload error', error);
      show('Upload failed', 'warning');
      clearInterval(timers.current[type]);
      dispatch(updateDocumentState({
        type,
        updates: { status: 'rejected', rejectReason: 'Upload failed. Please try again.' }
      }));
    }
  };

  const handleTakePhoto = async () => {
    if (!activeDoc) return;
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') return show('Camera permission is required.', 'warning');

      const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
      if (!result.canceled) {
        setShowSheet(false);
        simulateUpload(activeDoc, result.assets[0].uri, 'camera', formatBytes(result.assets[0].fileSize));
      }
    } catch (e) {
      console.log(e);
      setShowSheet(false);
    }
  };

  const handlePickImage = async () => {
    if (!activeDoc) return;
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') return show('Gallery permission is required.', 'warning');

      const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5 });
      if (!result.canceled) {
        setShowSheet(false);
        simulateUpload(activeDoc, result.assets[0].uri, 'gallery', formatBytes(result.assets[0].fileSize));
      }
    } catch (e) {
      console.log(e);
      setShowSheet(false);
    }
  };

  const completedCount = useMemo(() => {
    return Object.values(docs).filter((d) => d.status === 'uploaded').length;
  }, [docs]);

  const allDone = completedCount === 3;

  const handleContinue = async () => {
    if (!allDone) return;
    try {
      await submitDocs().unwrap();
      show('Next: vehicle details →', 'success');
      setTimeout(() => router.push('/(auth)/onboarding/vehicle'), 600);
    } catch (e) {
      show('Failed to submit documents.', 'warning');
      console.error(e);
    }
  };

  // Cleanup timers
  useEffect(() => {
    return () => {
      Object.values(timers.current).forEach(clearInterval);
    };
  }, []);

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>
      <OnboardingHeader
        title="Upload your documents"
        subtitle="Verification"
        currentStep={2}
        totalSteps={4}
      />

      <KeyboardAwareScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText variant="h1" style={{ letterSpacing: -0.24 }}>Verify your identity</ThemedText>
        <ThemedText variant="small" color="textMuted" style={{ marginTop: 4 }}>
          Upload clear photos of all three documents. Our team verifies them within 24 hours.
        </ThemedText>

        <DocumentProgressPill current={completedCount} total={3} />

        <DocumentCard
          title="Aadhaar / KYC"
          description="Government ID for identity verification"
          icon={IdCard}
          state={docs.AADHAAR}
          onUploadPress={() => handleOpenSheet('AADHAAR')}
        />

        <DocumentCard
          title="Driving Licence"
          description="Valid two-wheeler driving licence"
          icon={Contact}
          state={docs.DRIVING_LICENCE}
          onUploadPress={() => handleOpenSheet('DRIVING_LICENCE')}
        />

        <DocumentCard
          title="Vehicle RC"
          description="Registration certificate of your vehicle"
          icon={CarFront}
          state={docs.VEHICLE_RC}
          onUploadPress={() => handleOpenSheet('VEHICLE_RC')}
        />

        <Row align="center" justify="center" gap="xs" style={{ marginTop: 12 }}>
          <Icon icon={Lock} size="sm" color={theme.colors.textMuted} />
          <ThemedText variant="caption" color="textMuted">
            Your documents are encrypted and secure.
          </ThemedText>
        </Row>
      </KeyboardAwareScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomCta, { paddingTop: 14, paddingBottom: 24 }]}>
        <Button
          title={allDone ? 'Continue to vehicle' : 'Upload all documents to continue'}
          size="lg"
          fullWidth
          disabled={!allDone}
          loading={isSubmitting}
          onPress={handleContinue}
          rightIcon={allDone ? ArrowRight : undefined}
        />
      </View>

      <BottomSheet
        visible={showSheet}
        onClose={() => setShowSheet(false)}
        title={
          activeDoc === 'AADHAAR' ? 'Upload Aadhaar' :
            activeDoc === 'DRIVING_LICENCE' ? 'Upload Driving Licence' : 'Upload Vehicle RC'
        }
      >
        <Stack gap="sm">
          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handleTakePhoto}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={Camera} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Take a photo</ThemedText>
              <ThemedText variant="caption" color="textMuted">Capture the document now</ThemedText>
            </View>
          </Pressable>

          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handlePickImage}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={ImageIcon} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Choose from gallery</ThemedText>
              <ThemedText variant="caption" color="textMuted">Upload an existing photo or PDF</ThemedText>
            </View>
          </Pressable>
        </Stack>
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 140, // Ensure enough padding so inputs clear the absolute CTA
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  srcOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderWidth: 1.5,
    borderRadius: 14,
  },
  srcIco: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
