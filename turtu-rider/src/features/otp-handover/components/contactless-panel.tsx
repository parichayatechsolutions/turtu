import React from 'react';
import { StyleSheet, View, TouchableOpacity, Image } from 'react-native';
import { ThemedText } from '@/components/themed';
import { useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Camera, CheckCircle2, RefreshCw } from 'lucide-react-native';

interface ContactlessPanelProps {
  proofPhotoUri: string | null;
  onTakePhoto: () => void;
  onRetakePhoto: () => void;
}

export function ContactlessPanel({ proofPhotoUri, onTakePhoto, onRetakePhoto }: ContactlessPanelProps) {
  const theme = useTheme();

  if (proofPhotoUri) {
    return (
      <View style={[styles.doneContainer, { backgroundColor: theme.colors.surfaceMuted }]}>
        <View style={styles.thumbWrapper}>
          {proofPhotoUri.startsWith('file://') ? (
            <Image source={{ uri: proofPhotoUri }} style={styles.thumb} />
          ) : (
            <View style={[styles.thumb, { backgroundColor: theme.colors.success }]}>
               <Icon icon={CheckCircle2} size={24} color="primaryOn" />
            </View>
          )}
        </View>
        
        <View style={styles.doneInfo}>
          <View style={styles.doneTitleRow}>
            <ThemedText variant="bodyStrong" style={styles.doneTitle}>
              Drop photo captured
            </ThemedText>
            <View style={[styles.inlineCheck, { backgroundColor: theme.colors.success }]}>
              <Icon icon={CheckCircle2} size={14} color="primaryOn" />
            </View>
          </View>
          <ThemedText variant="caption" color="textSecondary" style={styles.doneMeta}>
            proof_{new Date().getTime().toString().slice(-6)}.jpg · {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </ThemedText>
        </View>

        <TouchableOpacity 
          style={[styles.retakeBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          onPress={onRetakePhoto}
          activeOpacity={0.8}
        >
          <Icon icon={RefreshCw} size={16} color="text" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.proofZone, { borderColor: theme.colors.border }]}
        activeOpacity={0.8}
        onPress={onTakePhoto}
      >
        <View style={[styles.proofIco, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={Camera} size={26} color="primary" />
        </View>
        <ThemedText variant="bodyStrong" style={styles.proofTxt}>
          Take a photo of the drop
        </ThemedText>
        <ThemedText variant="caption" color="textSecondary" style={styles.proofSub}>
          Show the order left safely at the door.{'\n'}The customer gets this photo as proof.
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  proofZone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  proofIco: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proofTxt: {
    fontSize: 14,
  },
  proofSub: {
    textAlign: 'center',
    lineHeight: 16,
  },
  doneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
  },
  thumbWrapper: {
    position: 'relative',
  },
  thumb: {
    width: 54,
    height: 54,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneInfo: {
    flex: 1,
  },
  doneTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  doneTitle: {
    fontSize: 13,
  },
  inlineCheck: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneMeta: {
    fontFamily: 'monospace',
    marginTop: 2,
  },
  retakeBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
