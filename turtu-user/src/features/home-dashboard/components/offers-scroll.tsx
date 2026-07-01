import { ScrollView, View } from 'react-native';
import { SectionHeader } from '@/components/ui/section-header';
import { OfferCard } from '@/components/ui/offer-card';
import { useTheme } from '@/theme';
import type { OfferBannerData } from '@/features/home-dashboard/types';

type OffersScrollProps = {
  offers: OfferBannerData[];
  onViewAll?: () => void;
  onOfferPress?: (offer: OfferBannerData) => void;
};

export function OffersScroll({ offers, onViewAll, onOfferPress }: OffersScrollProps) {
  const theme = useTheme();
  if (offers.length === 0) return null;

  return (
    <View>
      <SectionHeader title="Offers for you" actionLabel="View all" onAction={onViewAll} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: theme.spacing.xl,
          paddingRight: theme.spacing.md,
          gap: theme.spacing.sm,
        }}
        style={{ marginTop: theme.spacing.sm - 4 }}
      >
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} onPress={onOfferPress} />
        ))}
      </ScrollView>
    </View>
  );
}
