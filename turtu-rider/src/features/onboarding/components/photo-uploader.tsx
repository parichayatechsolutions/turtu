import { Pressable, View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Camera, User } from 'lucide-react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';

type PhotoUploaderProps = {
  photoUrl?: string;
  initials?: string;
  onPress: () => void;
};

export function PhotoUploader({ photoUrl, initials, onPress }: PhotoUploaderProps) {
  const theme = useTheme();

  const isFilled = !!photoUrl || !!initials;

  return (
    <View style={styles.container}>
      <Pressable onPress={onPress} style={[
        styles.ring,
        {
          backgroundColor: isFilled ? theme.palette.forest : theme.palette.frost,
          borderColor: isFilled ? theme.palette.forest : theme.palette.sage,
          borderStyle: isFilled ? 'solid' : 'dashed',
          borderWidth: isFilled ? 3 : 2,
        }
      ]}>
        {photoUrl ? (
          <Image 
            source={{ uri: photoUrl }} 
            style={styles.image} 
            contentFit="cover" 
          />
        ) : isFilled && initials ? (
          <ThemedText variant="h1" style={{ color: 'white', fontSize: 38 }}>
            {initials}
          </ThemedText>
        ) : (
          <Icon icon={User} size="lg" color={theme.palette.forest} />
        )}
        
        <View style={[styles.camBadge, {
          backgroundColor: theme.palette.amber,
          borderColor: 'white',
        }]}>
          <Icon icon={Camera} size="sm" color={theme.palette.midnight} />
        </View>
      </Pressable>
      
      <ThemedText 
        variant="caption" 
        style={{ 
          marginTop: theme.spacing.md,
          color: isFilled ? theme.palette.forest : theme.colors.textMuted,
          fontWeight: '500',
        }}
      >
        {isFilled ? 'Photo added' : 'Add a profile photo'}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 22,
  },
  ring: {
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'visible', // to show badge
  },
  camBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 52,
  },
});
