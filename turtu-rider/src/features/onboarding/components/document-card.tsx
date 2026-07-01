import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon } from '@/icons';
import { UploadCloud, CheckCircle2, AlertCircle, Upload, FileText, Image as ImageIcon } from 'lucide-react-native';
import { DocumentState } from '../types';

type DocumentCardProps = {
  title: string;
  description: string;
  icon: any;
  state: DocumentState;
  onUploadPress: () => void;
};

export function DocumentCard({ title, description, icon, state, onUploadPress }: DocumentCardProps) {
  const theme = useTheme();

  // Determine border color based on state
  let borderColor = theme.colors.border;
  if (state.status === 'uploaded') borderColor = theme.palette.forest;
  if (state.status === 'rejected') borderColor = theme.colors.danger;

  // Render Badge
  const renderBadge = () => {
    let text = 'Required';
    let bg = theme.colors.surfaceMuted;
    let color = theme.colors.textMuted;

    if (state.status === 'uploading') {
      text = 'Uploading';
      bg = '#FEF7E6';
      color = theme.palette.gold;
    } else if (state.status === 'uploaded') {
      text = 'Uploaded';
      bg = theme.palette.frost;
      color = theme.palette.forest;
    } else if (state.status === 'rejected') {
      text = 'Rejected';
      bg = '#FEF2F2';
      color = theme.colors.danger;
    }

    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <ThemedText style={[styles.badgeTxt, { color }]}>{text}</ThemedText>
      </View>
    );
  };

  // Render Action Area
  const renderAction = () => {
    if (state.status === 'empty') {
      return (
        <Pressable 
          onPress={onUploadPress}
          style={[styles.uploadZone, { borderColor: theme.colors.border }]}
        >
          <View style={[styles.uzIco, { backgroundColor: theme.palette.frost }]}>
            <Icon icon={UploadCloud} color={theme.palette.forest} size="md" />
          </View>
          <ThemedText variant="bodySmallStrong" style={{ marginTop: 8 }}>Tap to upload</ThemedText>
          <ThemedText variant="caption" color="textMuted">Camera or gallery · JPG, PNG, PDF</ThemedText>
        </Pressable>
      );
    }

    if (state.status === 'uploading') {
      const pct = state.progress ?? 0;
      return (
        <View style={[styles.uploadingArea, { backgroundColor: theme.colors.surfaceMuted }]}>
          <View style={[styles.upThumb, { backgroundColor: theme.colors.border, overflow: 'hidden' }]}>
            {state.fileUri ? (
              <Image source={{ uri: state.fileUri }} style={StyleSheet.absoluteFill} contentFit="cover" />
            ) : (
              <Icon icon={ImageIcon} color={theme.colors.textMuted} size="md" />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodySmallStrong">{state.fileName || 'Uploading...'}</ThemedText>
            <View style={[styles.upBar, { backgroundColor: theme.colors.border }]}>
              <View style={[styles.upBarFill, { width: `${pct}%`, backgroundColor: theme.palette.forest }]} />
            </View>
            <ThemedText variant="caption" color="textMuted" style={{ marginTop: 4, fontVariant: ['tabular-nums'] }}>
              Uploading… {pct}%
            </ThemedText>
          </View>
        </View>
      );
    }

    if (state.status === 'uploaded') {
      return (
        <View style={[styles.uploadedArea, { backgroundColor: theme.palette.frost }]}>
          <View style={[styles.pvThumb, { backgroundColor: theme.palette.sage, overflow: 'hidden' }]}>
            {state.fileUri ? (
              <Image source={{ uri: state.fileUri }} style={StyleSheet.absoluteFill} contentFit="cover" />
            ) : (
              <Icon icon={ImageIcon} color={theme.palette.pine} size="md" />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Row align="center" gap="xs">
              <ThemedText variant="bodySmallStrong">{state.fileName}</ThemedText>
              <Icon icon={CheckCircle2} color={theme.palette.forest} size="sm" />
            </Row>
            <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2 }}>
              {state.fileSize || 'Image'} · uploaded
            </ThemedText>
          </View>
          <Pressable onPress={onUploadPress} style={[styles.pvBtn, { borderColor: theme.colors.border }]}>
            <ThemedText variant="caption" style={{ color: theme.palette.forest, fontWeight: '700' }}>Replace</ThemedText>
          </Pressable>
        </View>
      );
    }

    if (state.status === 'rejected') {
      return (
        <View>
          <View style={styles.rejNote}>
            <Icon icon={AlertCircle} color={theme.colors.danger} size="sm" style={{ marginTop: 2 }} />
            <ThemedText variant="caption" style={{ color: '#991B1B', flex: 1, lineHeight: 18 }}>
              <ThemedText variant="caption" style={{ color: theme.colors.danger, fontWeight: '700' }}>Rejected by verification team: </ThemedText>
              {state.rejectReason}
            </ThemedText>
          </View>
          <Pressable onPress={onUploadPress} style={[styles.reuploadBtn, { borderColor: theme.colors.danger }]}>
            <Icon icon={Upload} color={theme.colors.danger} size="sm" />
            <ThemedText variant="bodySmallStrong" color="danger">Re-upload document</ThemedText>
          </Pressable>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={[styles.card, { borderColor }]}>
      <Row align="flex-start" gap="md">
        <View style={[styles.docIco, { backgroundColor: theme.palette.frost }]}>
          <Icon icon={icon} color={theme.palette.forest} size="md" />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="bodyStrong" style={{ fontSize: 14.5 }}>{title}</ThemedText>
          <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2, lineHeight: 16 }}>{description}</ThemedText>
        </View>
        {renderBadge()}
      </Row>
      <View style={{ marginTop: 14 }}>
        {renderAction()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  docIco: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeTxt: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  uploadZone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
  },
  uzIco: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadingArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    padding: 14,
  },
  upThumb: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upBar: {
    height: 6,
    borderRadius: 999,
    marginTop: 8,
    overflow: 'hidden',
  },
  upBarFill: {
    height: '100%',
    borderRadius: 999,
  },
  uploadedArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    padding: 12,
  },
  pvThumb: {
    width: 54,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pvBtn: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  rejNote: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 12,
    marginTop: 4,
  },
  reuploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 46,
    borderWidth: 1.5,
    backgroundColor: 'white',
    borderRadius: 12,
    marginTop: 12,
  },
});
