import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectUser } from '@/features/auth/store/selectors';
import { logout } from '@/features/auth/store/auth-slice';
import { useTheme } from '@/theme';
import { ShoppingBag, CreditCard, MapPin, Heart, Gift, Bell, FileText, Bookmark, HelpCircle, Award } from '@/icons';

import { ProfileHeader } from '../Components/ProfileHeader';
import { StatBar } from '../Components/StatBar';
import { WalletCoinsCard } from '../Components/WalletCoinsCard';
import { PlusBanner } from '../Components/PlusBanner';
import { MenuSection, type MenuItem } from '../Components/MenuSection';
import { AccountFooter } from '../Components/AccountFooter';
import { LogoutModal, PlusModal, WalletSheet, CoinsSheet, LanguageSheet } from '../Components/AccountModals';
import { useToast } from '@/components/ui/toast';
import { useGetUnreadCountQuery } from '@/features/featuregrowth/notifications/services/notifications-api';

type OverlayState = 'none' | 'logout' | 'plus' | 'wallet' | 'coins' | 'lang';

import { useListOrdersQuery } from '@/features/account/OrderHistory/Services/OrderHistoryApi';

import { useListFavouritesQuery } from '@/features/account/Favourites/Services/FavouritesApi';

export function AccountHome() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const router = useRouter();
  const { colors } = useTheme();
  const navigateToOrderHistory = () => { (router as any).push('/order-history'); };
  const navigateToFavourites = () => { (router as any).push('/favourites'); };
  const { show } = useToast();
  const { data: unreadData } = useGetUnreadCountQuery();
  const unreadCount = unreadData?.count ?? 0;

  const { data: orderData } = useListOrdersQuery();
  const totalOrders = orderData?.counts?.all ?? 0;
  const liveOrders = orderData?.counts?.live ?? 0;
  const pastOrders = totalOrders - liveOrders;

  const { data: favData } = useListFavouritesQuery();
  const totalStores = (favData?.counts?.restaurants ?? 0) + (favData?.counts?.stores ?? 0);
  const totalDishes = favData?.counts?.dishes ?? 0;


  // Mock data for UI
  const [walletBalance] = useState(45); // Set to < 50 to test edge case
  const localCoins = useAppSelector((state) => state.rewardsCoins.coinBalance);
  const [isPlusActive] = useState(false);
  // Overlay state
  const [activeOverlay, setActiveOverlay] = useState<OverlayState>('none');
  const [currentLang, setCurrentLang] = useState('EN');

  const closeOverlay = () => setActiveOverlay('none');

  const handleLogoutConfirm = () => {
    closeOverlay();
    show('Signed out · See you soon!', 'error');
    dispatch(logout());
  };

  const handlePlusConfirm = () => {
    closeOverlay();
    show('🌟 Plus trial started · 30 days free', 'success');
  };


  const ordersMenu: MenuItem[] = [
    {
      id: 'orders',
      title: 'Order history',
      subTitle: totalOrders === 0 ? 'No orders yet' : `${pastOrders} past orders${liveOrders > 0 ? ` · ${liveOrders} ongoing` : ''}`,
      icon: FileText,
      iconStyle: 'steel',
      badge: liveOrders > 0 ? { text: `${liveOrders} LIVE`, type: 'danger', isPulsing: true } : undefined,
      onPress: navigateToOrderHistory,
    },
    {
      id: 'payments',
      title: 'Payment Methods',
      subTitle: 'UPI · 2 cards saved',
      icon: CreditCard,
      iconStyle: 'forest',
      onPress: () => (router as any).push('/payment-methods'),
    },
    {
      id: 'addresses',
      title: 'Saved Addresses',
      subTitle: "Home · Work · Mom's place",
      icon: MapPin,
      iconStyle: 'amber',
      onPress: () => (router as any).push('/saved-addresses'),
    },
  ];

  const personalizationMenu: MenuItem[] = [
    {
      id: 'favourites',
      title: 'Favourites & lists',
      subTitle: (totalStores === 0 && totalDishes === 0) ? 'No items saved' : `${totalStores} stores · ${totalDishes} dishes saved`,
      icon: Bookmark,
      iconStyle: 'sage',
      onPress: () => router.push('/favourites'),
    },
    {
      id: 'refer',
      title: 'Refer & earn',
      subTitle: 'Earn ₹100 per friend joined',
      icon: Gift,
      iconStyle: 'amber',
      badge: { text: '+₹400', type: 'amber' },
      onPress: () => router.push('/refer-earn' as any),
    },
    {
      id: 'loyalty',
      title: 'LocalBites Loyalty',
      subTitle: 'View your tier & perks',
      icon: Award,
      iconStyle: 'amber',
      onPress: () => router.push('/loyalty' as any),
    },
    {
      id: 'notifications',
      title: 'Notifications',
      subTitle: 'Push, email, SMS Preferences',
      icon: Bell,
      iconStyle: 'steel',
      onPress: () => (router as any).push('/push-preferences'),
    },
  ];

  const helpMenu: MenuItem[] = [
    {
      id: 'support',
      title: 'Help & support',
      subTitle: 'Chat with us · Order help · FAQs',
      icon: HelpCircle,
      iconStyle: 'forest',
      onPress: () => (router as any).push('/help-support'),
    },
    {
      id: 'empty-states',
      title: 'Empty States Catalog',
      subTitle: 'Browse 8 empty state templates',
      icon: Bookmark,
      iconStyle: 'steel',
      onPress: () => (router as any).push('/empty-states'),
    },
    {
      id: 'error-states',
      title: 'Error States Catalog',
      subTitle: 'Browse 8 error & failure states',
      icon: FileText,
      iconStyle: 'amber',
      onPress: () => (router as any).push('/error-states'),
    },
    {
      id: 'legal',
      title: 'Terms & privacy',
      subTitle: 'Updated 12 Mar 2026',
      icon: FileText,
      iconStyle: 'steel',
      onPress: () => { },
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ProfileHeader
          user={{
            name: user?.name || 'Guest User',
            memberSince: 'Jan 2024',
            phone: (user as any)?.phone || '+91 98765 43210',
          }}
          onBack={() => (router as any).push('/(app)')}
          onLanguage={() => setActiveOverlay('lang')}
          onSettings={() => router.push('/edit-profile')}
          onEditAvatar={() => router.push({ pathname: '/edit-profile', params: { openPhotoSheet: 'true' } })}
        />

        <StatBar
          totalOrders={totalOrders}
          savedThisYear={totalOrders > 0 ? 3420 : 0}
          topMerchantEmoji="🍞"
          topMerchantName="Top: Magnolia"
          onStatPress={() => { }}
        />

        <WalletCoinsCard
          walletBalance={walletBalance}
          localCoins={localCoins}
          onWalletPress={() => setActiveOverlay('wallet')}
          onCoinsPress={() => router.push('/rewards-coins')}
        />

        <PlusBanner
          isPlusActive={isPlusActive}
          expiryDate="15 June 2026"
          onPress={() => setActiveOverlay('plus')}
        />

        <MenuSection title="Orders & money" items={ordersMenu} />
        <MenuSection title="Personalization" items={personalizationMenu} />
        <MenuSection title="Help" items={helpMenu} />

        <AccountFooter
          version="v 2.6.4"
          onLogout={() => setActiveOverlay('logout')}
        />
      </ScrollView>

      {/* Overlays */}
      <LogoutModal visible={activeOverlay === 'logout'} onClose={closeOverlay} onConfirm={handleLogoutConfirm} />
      <PlusModal visible={activeOverlay === 'plus'} onClose={closeOverlay} onConfirm={handlePlusConfirm} />
      <WalletSheet visible={activeOverlay === 'wallet'} onClose={closeOverlay} balance={walletBalance} />
      <CoinsSheet visible={activeOverlay === 'coins'} onClose={closeOverlay} balance={localCoins} />
      <LanguageSheet
        visible={activeOverlay === 'lang'}
        onClose={closeOverlay}
        currentLang={currentLang}
        onSelect={(langObj: any) => {
          setCurrentLang(langObj.code);
          closeOverlay();
          const namePart = langObj.name !== langObj.native ? ` · ${langObj.native}` : '';
          show(`Language: ${langObj.name}${namePart}`, 'success');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});
