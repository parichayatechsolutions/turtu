/**
 * Scenario 7: Search Fallback (No Results)
 * PRD 10.1 — "Nothing matches [query]"
 */
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { SearchEmptyIllustration } from '../Components/EmptyStateIllustrations';
import { X } from '@/icons';

type SearchEmptyScreenProps = {
  /** The search query that yielded zero results */
  query?: string;
  /** Handler to clear the search input */
  onClearSearch: () => void;
  /** Handler when clicking a try-searching suggestion chip */
  onSearchTerm?: (term: string) => void;
};

export function SearchEmptyScreen({ query = 'sushi delivery', onClearSearch, onSearchTerm }: SearchEmptyScreenProps) {
  const toast = useToast();

  const handleChipPress = (label: string) => {
    toast.show(`Searching ${label}`, 'success');
    if (onSearchTerm) {
      onSearchTerm(label);
    }
  };

  return (
    <EmptyStateView
      illustration={<SearchEmptyIllustration />}
      blobColor="purple"
      headline={`Nothing matches "${query}"`}
      headlineEmphasis={`"${query}"`}
      body={`No results for ${query} near Koramangala. Try removing filters, searching a broader term, or check spelling. We deliver from 200+ stores in your area.`}
      bodyBold={['200+ stores']}
      suggestions={{
        title: 'TRY SEARCHING',
        chips: [
          { label: 'Japanese', onPress: () => handleChipPress('Japanese') },
          { label: 'Chinese', onPress: () => handleChipPress('Chinese') },
          { label: 'Asian', onPress: () => handleChipPress('Asian') },
          { label: 'Rolls', onPress: () => handleChipPress('Rolls') },
          { label: 'Healthy bowls', onPress: () => handleChipPress('Healthy bowls') },
        ],
      }}
    >
      <EmptyStateButton
        label="Clear search"
        icon={X}
        variant="ink"
        onPress={() => {
          onClearSearch();
        }}
      />
      <EmptyStateSecondaryLink
        label="Request this restaurant"
        onPress={() => {
          toast.show(`Searching ${query}`, 'success');
        }}
      />
    </EmptyStateView>
  );
}
