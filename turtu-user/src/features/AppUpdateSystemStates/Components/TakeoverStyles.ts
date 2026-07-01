import { StyleSheet } from 'react-native';
import { useTheme } from '@/theme';

export const useTakeoverStyles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    brandStrip: {
      flexDirection: 'row', alignItems: 'center', gap: 12,
      paddingHorizontal: 16, paddingVertical: 12,
      borderBottomWidth: 1, borderBottomColor: theme.colors.border,
      backgroundColor: theme.colors.surface, zIndex: 5,
    },
    brandMark: {
      width: 32, height: 32, borderRadius: 9,
      backgroundColor: theme.colors.text, alignItems: 'center', justifyContent: 'center'
    },
    brandMarkText: { color: theme.palette.amber, fontFamily: 'Fraunces_700Bold', fontSize: 16 },
    brandText: { flex: 1, fontFamily: 'Fraunces_500Medium', fontSize: 17, color: theme.colors.text, letterSpacing: -0.1 },
    brandVersion: {
      backgroundColor: theme.colors.background, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 100, paddingHorizontal: 9, paddingVertical: 3
    },
    brandVersionText: { fontSize: 10, color: theme.colors.textSecondary, fontWeight: '700', letterSpacing: 0.4 },
    
    takeover: { flex: 1 },
    heroBg: { paddingHorizontal: 24, paddingBottom: 40, paddingTop: 30, alignItems: 'center', overflow: 'hidden' },
    heroBgPad: { paddingTop: 47 },
    heroGlowTop: { position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.12)', opacity: 0.8 },
    heroGlowBottom: { position: 'absolute', bottom: -50, left: -30, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.08)', opacity: 0.8 },
    
    illuWrapper: { width: 130, height: 130, alignItems: 'center', justifyContent: 'center', marginBottom: 18, zIndex: 2 },
    illuBg: { position: 'absolute', inset: 8, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.18)' },
    headlineText: { fontFamily: 'Fraunces_500Medium', fontSize: 26, color: 'white', textAlign: 'center', letterSpacing: -0.5, marginBottom: 8, zIndex: 2 },
    subText: { fontSize: 13, lineHeight: 20, color: 'rgba(255,255,255,0.92)', textAlign: 'center', maxWidth: 280, marginBottom: 14, zIndex: 2 },
    
    chip: {
      flexDirection: 'row', alignItems: 'center', gap: 6,
      backgroundColor: 'rgba(255,255,255,0.20)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.30)',
      borderRadius: 100, paddingVertical: 5, paddingHorizontal: 12, zIndex: 2
    },
    chipDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.palette.amber },
    chipText: { fontSize: 10.5, fontWeight: '700', color: 'white', letterSpacing: 0.4 },
  
    bodyArea: { paddingHorizontal: 16, paddingTop: 18, backgroundColor: theme.colors.background, minHeight: 400 },
    infoCard: { backgroundColor: theme.colors.surface, borderRadius: 14, padding: 14, marginBottom: 12, elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 1 } },
    infoTitle: { fontSize: 11, color: theme.colors.textSecondary, fontWeight: '700', letterSpacing: 0.5, marginBottom: 10, textTransform: 'uppercase' },
    listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 6 },
    listItemBorder: { borderTopWidth: 1, borderTopColor: theme.colors.border },
    listIcon: { width: 22, height: 22, borderRadius: 7, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
    listText: { flex: 1, fontSize: 12.5, color: theme.colors.text, lineHeight: 18 },
  
    statsRow: { flexDirection: 'row', backgroundColor: theme.colors.surface, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 8, marginBottom: 12, elevation: 1 },
    statCell: { flex: 1, alignItems: 'center', paddingVertical: 4 },
    statCellBorder: { borderLeftWidth: 1, borderLeftColor: theme.colors.border },
    statNum: { fontFamily: 'Fraunces_600SemiBold', fontSize: 24, letterSpacing: -0.5, marginBottom: 4 },
    statLabel: { fontSize: 10, color: theme.colors.textSecondary, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
  
    reassureCard: { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 12, padding: 11, flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 12 },
    reassureIcon: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    reassureText: { flex: 1, fontSize: 11, color: theme.colors.textSecondary, lineHeight: 15.5, fontWeight: '600' },
  
    supportRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 6 },
    supportRowBorder: { borderTopWidth: 1, borderTopColor: theme.colors.border },
    supportIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    supportTitle: { fontSize: 12.5, fontWeight: '700', color: theme.colors.text, marginBottom: 2 },
    supportMeta: { fontSize: 10.5, color: theme.colors.textSecondary },
  
    timelineStep: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, position: 'relative' },
    timelineLine: { position: 'absolute', left: 11, top: 24, bottom: -2, width: 2, backgroundColor: theme.colors.border },
    timelineDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: theme.colors.surface, borderWidth: 2, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
    timelineTitle: { fontSize: 12.5, fontWeight: '700', lineHeight: 15, marginBottom: 2 },
    timelineMeta: { fontSize: 10.5, color: theme.colors.textSecondary, fontFamily: 'JetBrainsMono_400Regular', letterSpacing: 0.2 },
  
    regionRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 10 },
    regionFlag: { width: 36, height: 36, borderRadius: 10, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center' },
    regionInfo: { flex: 1 },
    regionName: { fontSize: 13, fontWeight: '700', color: theme.colors.text, lineHeight: 16 },
    regionStats: { fontSize: 10.5, color: theme.colors.textSecondary, marginTop: 2 },
    regionPill: { borderRadius: 4, paddingVertical: 2, paddingHorizontal: 6 },
    regionPillText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.4 },
  
    ctaStack: { marginTop: 6, gap: 8 },
    primaryBtn: { width: '100%', height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, elevation: 3, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, shadowOffset: { width: 0, height: 4 } },
    primaryBtnText: { color: 'white', fontSize: 14, fontWeight: '700' },
    secondaryBtn: { width: '100%', height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, backgroundColor: theme.colors.surface, borderWidth: 1.5, borderColor: theme.colors.border },
    secondaryBtnText: { color: theme.colors.text, fontSize: 13, fontWeight: '700' },
    textBtn: { backgroundColor: 'transparent', borderWidth: 0, height: 44, elevation: 0, shadowOpacity: 0 }
  });
};
