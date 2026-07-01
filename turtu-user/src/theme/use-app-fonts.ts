/**
 * Loads Fraunces (display) and DM Sans (body) at app startup.
 * Call this in the root layout before rendering the app.
 *
 * Returns `true` once fonts are ready (or have failed — we don't block
 * the app on a font error). Use it to keep the splash screen visible.
 */
import { useFonts as useGoogleFonts } from 'expo-font';
import {

  Fraunces_500Medium,
  Fraunces_500Medium_Italic,
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';

export function useAppFonts(): boolean {
  const [loaded, error] = useGoogleFonts({
    Fraunces_500Medium,
    Fraunces_500Medium_Italic,
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
  });
  return loaded || !!error;
}
