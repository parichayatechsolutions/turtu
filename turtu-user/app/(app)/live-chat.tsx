import React, { useState } from 'react';
import { View, StyleSheet, Linking, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LiveChatOverlay } from '@/features/account/HelpSupport/Components/LiveChatOverlay';
import { CallModal } from '@/features/account/HelpSupport/Components/CallModal';

export default function LiveChatRoute() {
  const router = useRouter();
  const [callModalVisible, setCallModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <LiveChatOverlay
        visible={true}
        onClose={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/help-support');
          }
        }}
        onCallPress={() => setCallModalVisible(true)}
      />
      <CallModal
        visible={callModalVisible}
        onClose={() => setCallModalVisible(false)}
        onCallConfirm={() => {
          setCallModalVisible(false);
          if (Platform.OS !== 'web') {
            Linking.openURL('tel:18005550199').catch(() => {});
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
