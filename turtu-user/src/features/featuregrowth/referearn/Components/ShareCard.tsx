import {
  StyleSheet,
  View,
  TouchableOpacity,
  Share,
  Linking,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Copy, Share2, MessageSquare } from '@/icons';

interface ShareCardProps {
  onCopySuccess: () => void;
  onWhatsAppPress: () => void;
  onRulesPress: () => void;
}

const REFERRAL_CODE = 'ARJUN100';
export const SHARE_MESSAGE = `Hey! 👋 Try LocalBites — Bengaluru's neighbourhood app for food, grocery, parcel & local stores all in one place.

Use my code ${REFERRAL_CODE} at signup to get ₹100 off your first order!

localbites.app/i/${REFERRAL_CODE}`;

export function ShareCard({
  onCopySuccess,
  onWhatsAppPress,
  onRulesPress,
}: ShareCardProps) {
  const theme = useTheme();

  const handleCopy = async () => {
    await Clipboard.setStringAsync(REFERRAL_CODE);
    onCopySuccess();
  };

  const handleSMS = async () => {
    const url = `sms:?body=${encodeURIComponent(SHARE_MESSAGE)}`;
    Linking.openURL(url).catch(() => {
      Share.share({ message: SHARE_MESSAGE });
    });
  };

  const handleMore = () => {
    Share.share({ message: SHARE_MESSAGE });
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          marginHorizontal: theme.spacing.lg,
          marginBottom: pickAndDropSize.cardPadding,
          borderRadius: theme.radii.cardLg,
          padding: pickAndDropSize.cardPadding,
          ...theme.shadows.card,
        },
      ]}
    >
      <View style={[styles.labelRow, { marginBottom: theme.spacing.sm }]}>
        <ThemedText
          variant="labelStrong"
          color="textSecondary"
          style={styles.label}
        >
          YOUR REFERRAL CODE
        </ThemedText>
        <TouchableOpacity onPress={onRulesPress}>
          <ThemedText
            variant="labelStrong"
            style={{ color: theme.colors.primary }}
          >
            RULES
          </ThemedText>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleCopy}
        style={[
          styles.codeDisplay,
          {
            backgroundColor: theme.colors.surfaceMuted,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.card,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: pickAndDropSize.cardPadding,
            marginBottom: theme.spacing.md,
            borderWidth: pickAndDropSize.borderWidthBadge,
          },
        ]}
      >
        <ThemedText
          variant="h1"
          style={[styles.codeText, { color: theme.colors.text }]}
        >
          {REFERRAL_CODE}
        </ThemedText>
        <TouchableOpacity
          onPress={handleCopy}
          style={[
            styles.copyBtn,
            {
              backgroundColor: theme.palette.midnight,
              paddingHorizontal: pickAndDropSize.listRowPaddingV,
              paddingVertical: pickAndDropSize.bubblePaddingV,
              borderRadius: theme.radii.md,
            },
          ]}
        >
          <Copy
            size={11}
            color={theme.palette.amber}
            style={[styles.copyIcon, { marginRight: theme.spacing.xs }]}
          />
          <ThemedText
            variant="labelStrong"
            style={{ color: theme.palette.amber }}
          >
            COPY
          </ThemedText>
        </TouchableOpacity>
      </TouchableOpacity>

      <View style={styles.channelsRow}>
        <TouchableOpacity
          onPress={onWhatsAppPress}
          style={styles.channel}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.channelIconCircle,
              {
                backgroundColor: theme.palette.whatsapp,
                width: pickAndDropSize.icon44,
                height: pickAndDropSize.icon44,
                borderRadius: theme.radii.cardMd,
                marginBottom: theme.spacing.xs,
              },
            ]}
          >
            <FontAwesome name="whatsapp" size={22} color={theme.palette.white} />
          </View>
          <ThemedText variant="microStrong" color="text">
            WhatsApp
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSMS}
          style={styles.channel}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.channelIconCircle,
              {
                backgroundColor: theme.palette.steel,
                width: pickAndDropSize.icon44,
                height: pickAndDropSize.icon44,
                borderRadius: theme.radii.cardMd,
                marginBottom: theme.spacing.xs,
              },
            ]}
          >
            <MessageSquare size={20} color={theme.palette.white} />
          </View>
          <ThemedText variant="microStrong" color="text">
            SMS
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleCopy}
          style={styles.channel}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.channelIconCircle,
              {
                backgroundColor: theme.palette.midnight,
                width: pickAndDropSize.icon44,
                height: pickAndDropSize.icon44,
                borderRadius: theme.radii.cardMd,
                marginBottom: theme.spacing.xs,
              },
            ]}
          >
            <Copy size={20} color={theme.palette.amber} />
          </View>
          <ThemedText variant="microStrong" color="text">
            Copy
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleMore}
          style={styles.channel}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.channelIconCircle,
              {
                backgroundColor: theme.palette.gold,
                width: pickAndDropSize.icon44,
                height: pickAndDropSize.icon44,
                borderRadius: theme.radii.cardMd,
                marginBottom: theme.spacing.xs,
              },
            ]}
          >
            <Share2 size={20} color={theme.palette.white} />
          </View>
          <ThemedText variant="microStrong" color="text">
            More
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 9.5,
  },
  codeDisplay: {
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codeText: {
    fontFamily: 'JetBrainsMono_700Bold',
    letterSpacing: 4,
    fontSize: 22,
    flex: 1,
    textAlign: 'center',
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  copyIcon: {},
  channelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  channel: {
    flex: 1,
    alignItems: 'center',
  },
  channelIconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
