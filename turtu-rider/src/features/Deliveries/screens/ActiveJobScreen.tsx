import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated,
  ScrollView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Svg, { Path, Rect, Circle, Line, Defs, Pattern } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, ChevronDown, ChevronUp, Phone, CornerDownRight, MapPin, Package, Check, AlertCircle } from '@/icons';
import { useTheme, palette } from '@/theme';
import { MOCK_JOBS } from '@/features/Deliveries/constants/mock-jobs';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export function ActiveJobScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();

  // Determine current job
  const jobKey = type && MOCK_JOBS[type] ? type : 'food';
  const currentJob = MOCK_JOBS[jobKey];

  // Scenarios state
  const [scenario, setScenario] = useState<string>('collapsed');
  const [expanded, setExpanded] = useState<boolean>(false);
  const [eta, setEta] = useState<string>('4 min');
  const [etaSub, setEtaSub] = useState<string>('to pickup');
  const [statusText, setStatusText] = useState<string>('Go to pickup');
  const [navInstrText, setNavInstrText] = useState<string>('Turn right onto 80ft Road');
  const [navDistText, setNavDistText] = useState<string>('in 300 m · to pickup');
  const [gpsDelayed, setGpsDelayed] = useState<boolean>(false);
  const [ctaText, setCtaText] = useState<string>("I've reached the restaurant");
  const [ctaClass, setCtaClass] = useState<'normal' | 'arrived' | 'confirming'>('normal');

  // Animation for expanding the floating sheet
  const expandAnim = useRef(new Animated.Value(0)).current;

  // Run scenario logic
  const runScenario = (s: string) => {
    const pickupName = currentJob.waypoints.find(w => w.type === 'you' || w.type === 'pickup')?.name || currentJob.waypoints[0].name;
    const isParcel = currentJob.type === 'parcel';
    const ctaArrivedLabel = isParcel ? 'pickup' : 'restaurant';

    setScenario(s);
    setExpanded(false);
    setGpsDelayed(false);
    setStatusText('Go to pickup');
    setEta('4 min');
    setEtaSub('to pickup');
    setNavInstrText('Turn right onto 80ft Road');
    setNavDistText(`in 300 m · to ${pickupName}`);
    setCtaText(`I've reached the ${ctaArrivedLabel}`);
    setCtaClass('normal');

    if (s === 'collapsed') {
      // Default state
    } else if (s === 'expanded') {
      setTimeout(() => {
        setExpanded(true);
      }, 200);
    } else if (s === 'approaching') {
      setEta('1 min');
      setNavInstrText(`${isParcel ? 'Pickup point' : 'Restaurant'} is ahead on your left`);
      setNavDistText(`in 120 m · ${pickupName}`);
    } else if (s === 'arrived') {
      setStatusText('Arrived at pickup');
      setEta('Now');
      setEtaSub('collect order');
      setNavInstrText(`You've arrived at ${pickupName}`);
      setNavDistText('Collect the order and confirm pickup');
      setCtaText('Confirm pickup');
      setCtaClass('arrived');
      setTimeout(() => {
        setExpanded(true);
      }, 200);
    } else if (s === 'delayed') {
      setGpsDelayed(true);
      setEta('~4 min');
    } else if (s === 'proceed') {
      setStatusText('Arrived at pickup');
      setEta('Now');
      setEtaSub('collect order');
      setNavInstrText(`You've arrived at ${pickupName}`);
      setNavDistText('Collect the order and confirm pickup');
      setCtaText('Confirming…');
      setCtaClass('confirming');
      setExpanded(true);

      setTimeout(() => {
        setCtaText('Confirming details...');
      }, 1000);

      setTimeout(() => {
        setCtaText('Pickup Confirmed!');
        // After confirmation simulation, route to pickup-confirmation screen
        setTimeout(() => {
          router.replace('/deliveries/pickup-confirmation');
        }, 1200);
      }, 2200);
    }
  };

  // Toggle expanded card state
  useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: expanded ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  // Handle CTA Click
  const handleCtaPress = () => {
    if (ctaClass === 'normal') {
      // Mark as arrived
      runScenario('arrived');
    } else if (ctaClass === 'arrived') {
      // Confirm pickup
      runScenario('proceed');
    }
  };

  // Run default scenario on mount and when selected job changes
  useEffect(() => {
    runScenario('collapsed');
  }, [currentJob]);

  // Map representation using Svg
  const renderMap = () => {
    return (
      <View style={StyleSheet.absoluteFill}>
        {/* Base Map Wash */}
        <Svg width="100%" height="100%" style={{ backgroundColor: palette.mapBase }}>
          <Defs>
            <Pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <Line x1="0" y1="0" x2="30" y2="0" stroke={palette.midnightAlpha10} strokeWidth="1" />
              <Line x1="0" y1="0" x2="0" y2="30" stroke={palette.midnightAlpha10} strokeWidth="1" />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#grid)" />

          {/* Fake Roads */}
          {/* Horizontal Roads */}
          <Rect x="0" y="220" width="100%" height="14" fill={palette.white} opacity="0.85" />
          <Rect x="0" y="480" width="100%" height="20" fill={palette.white} opacity="0.85" />
          {/* Vertical Roads */}
          <Rect x="80" y="0" width="16" height="100%" fill={palette.white} opacity="0.85" />
          <Rect x="260" y="0" width="12" height="100%" fill={palette.white} opacity="0.85" />
          {/* Diagonal Road */}
          <Rect
            x="-50"
            y="300"
            width="600"
            height="11"
            fill={palette.white}
            opacity="0.85"
            transform="rotate(18, 100, 300)"
          />

          {/* Active Route Path - You (at ~50% width, 75% height) to Pickup (at ~33% width, 25% height) */}
          <Path
            d="M 195 540 C 150 470, 170 360, 130 210"
            fill="none"
            stroke={palette.forestAlpha15}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <Path
            d="M 195 540 C 150 470, 170 360, 130 210"
            fill="none"
            stroke={palette.forest}
            strokeWidth="5"
            strokeDasharray="8,9"
            strokeLinecap="round"
          />

          {/* You / Courier Dot with pulsing outer ring */}
          <Circle cx="195" cy="540" r="16" fill={gpsDelayed ? palette.amberAlpha25 : 'rgba(51, 97, 126, 0.25)'} />
          <Circle cx="195" cy="540" r="9" fill={gpsDelayed ? palette.amber : palette.steel} stroke={palette.white} strokeWidth="3" />

          {/* Map Pins */}
          {/* You Pin */}
          <Circle cx="195" cy="510" r="1" />
        </Svg>

        {/* Floating Custom Map Pins */}
        <View style={[styles.mapPin, { left: 195 - 150, top: 540 - 58, width: 300, alignItems: 'center' }]}>
          <View style={[styles.pinBubble, { backgroundColor: gpsDelayed ? palette.amber : palette.slate }]}>
            <Text variant="microStrong" style={{ color: gpsDelayed ? palette.midnight : palette.white }}>
              {gpsDelayed ? "GPS update delayed · showing last location" : "You"}
            </Text>
          </View>
          <View style={[styles.pinTip, { borderTopColor: gpsDelayed ? palette.amber : palette.slate }]} />
        </View>

        <View style={[styles.mapPin, { left: 130 - 55, top: 210 - 58 }]}>
          <View style={[styles.pinBubble, { backgroundColor: palette.amber }]}>
            <Text variant="microStrong" style={{ color: palette.midnight }}>
              {currentJob.waypoints[0].name}
            </Text>
          </View>
          <View style={[styles.pinTip, { borderTopColor: palette.amber }]} />
        </View>
      </View>
    );
  };

  // Sheet Height Interpolation
  const sheetHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [74, 450], // Collapsed header size vs full expanded size
  });

  return (
    <SafeAreaView style={styles.root}>
      {/* ── SCENARIO NAVBAR ── */}
      <View style={styles.testNavbar}>
        <Text variant="captionStrong" style={styles.testNavbarTitle}>
          SCENARIO RUNNER:
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.testNavScroll}>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'collapsed' && styles.testNavBtnActive]}
            onPress={() => runScenario('collapsed')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'collapsed' && styles.testNavBtnTextActive]}>
              📍 En route
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'expanded' && styles.testNavBtnActive]}
            onPress={() => runScenario('expanded')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'expanded' && styles.testNavBtnTextActive]}>
              ⬆️ Expanded
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'approaching' && styles.testNavBtnActive]}
            onPress={() => runScenario('approaching')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'approaching' && styles.testNavBtnTextActive]}>
              🛵 Approach
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'arrived' && styles.testNavBtnActive]}
            onPress={() => runScenario('arrived')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'arrived' && styles.testNavBtnTextActive]}>
              ✅ Arrived
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'delayed' && styles.testNavBtnActive]}
            onPress={() => runScenario('delayed')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'delayed' && styles.testNavBtnTextActive]}>
              📡 GPS Delay
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, scenario === 'proceed' && styles.testNavBtnActive]}
            onPress={() => runScenario('proceed')}
          >
            <Text variant="microStrong" style={[styles.testNavBtnText, scenario === 'proceed' && styles.testNavBtnTextActive]}>
              ➡️ Confirm
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* ── MAP CONTAINER ── */}
      <View style={styles.mapContainer}>
        {renderMap()}

        {/* ── TOP NAVIGATION INSTRUCTION BANNER ── */}
        <View style={styles.mapTopBanner}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.replace('/(app)/(tabs)')}>
            <Icon icon={ChevronLeft} color="text" size="lg" />
          </TouchableOpacity>
          <View style={styles.navBanner}>
            <View style={styles.navTurnIconWrap}>
              <Icon icon={CornerDownRight} color="textOnDark" size="md" style={{ transform: [{ rotate: '-180deg' }] }} />
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="bodyStrong" style={{ color: palette.white, fontSize: 13.5 }}>
                {navInstrText}
              </Text>
              <Text variant="caption" style={{ color: palette.whiteOverlay85 }}>
                {navDistText}
              </Text>
            </View>
          </View>
        </View>

        {/* Delayed GPS Warning Chip */}
        {gpsDelayed && (
          <View style={styles.delayChip}>
            <Icon icon={AlertCircle} color="warning" size="xs" />
            <Text variant="captionStrong" style={{ color: palette.midnight, fontSize: 11 }}>
              GPS update delayed · showing last location
            </Text>
          </View>
        )}

        {/* ── FLOATING EXPANDABLE STATUS BAR ── */}
        <Animated.View style={[styles.floatBar, { height: sheetHeight }]}>
          {/* Collapsed Header Strip */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setExpanded(!expanded)}
            style={styles.floatCollapsedHeader}
          >
            <View style={styles.fcIcon}>
              <Icon icon={Package} color="primary" size="md" />
              <View style={styles.liveIndicatorDot} />
            </View>
            <View style={styles.fcInfo}>
              <Text variant="labelStrong" style={styles.fcStatusText}>
                {statusText}
              </Text>
              <Text variant="bodyStrong" style={styles.fcTitleText} numberOfLines={1}>
                {currentJob.waypoints[0].name} · {currentJob.id}
              </Text>
            </View>
            <View style={styles.fcEta}>
              <Text variant="h3" style={styles.fcEtaValue}>
                {eta}
              </Text>
              <Text variant="micro" style={{ color: palette.slate }}>
                {etaSub}
              </Text>
            </View>
            <View style={styles.fcChevron}>
              <Icon icon={expanded ? ChevronDown : ChevronUp} color="textSecondary" size="md" />
            </View>
          </TouchableOpacity>

          {/* Expanded content */}
          {expanded && (
            <ScrollView
              style={{ flex: 1 }}
              contentContainerStyle={styles.expandedContent}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.feDivider} />

              {/* Vendor details */}
              <View style={styles.vendorRow}>
                <View style={styles.vendorLogo}>
                  <Text style={styles.vendorLogoText}>
                    {currentJob.waypoints[0].name.charAt(0)}
                  </Text>
                </View>
                <View style={styles.vendorInfo}>
                  <Text variant="bodyStrong" style={styles.vendorName}>
                    {currentJob.waypoints[0].name}
                  </Text>
                  <Text variant="small" style={styles.vendorAddr}>
                    {currentJob.waypoints[0].address}
                  </Text>
                  <View style={styles.vendorMeta}>
                    <Text variant="micro" style={{ color: palette.steel }}>
                      FSSAI <Text variant="microStrong" style={{ color: palette.midnight }}>12345</Text>
                    </Text>
                    <Text variant="micro" style={{ color: palette.steel }}>·</Text>
                    <Text variant="micro" style={{ color: palette.steel }}>
                      <Text variant="microStrong" style={{ color: palette.midnight }}>
                        {currentJob.waypoints[0].distance.split('·')[0].trim().includes('away')
                          ? currentJob.waypoints[0].distance.split('·')[0].trim()
                          : `${currentJob.waypoints[0].distance.split('·')[0].trim()} away`}
                      </Text>
                    </Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.callBtn}>
                  <Icon icon={Phone} color="textOnDark" size="md" />
                </TouchableOpacity>
              </View>

              {/* Order Details Panel */}
              <View style={styles.orderSummaryPanel}>
                <View style={styles.orderSummaryHeader}>
                  <Text variant="microStrong" style={{ color: palette.midnight }}>
                    Order {currentJob.id}
                  </Text>
                  <Text variant="smallStrong" style={{ color: palette.forest }}>
                    You earn ₹{currentJob.grossEarnings}
                  </Text>
                </View>
                {currentJob.items?.map((item, idx) => (
                  <View key={idx} style={styles.orderItemRow}>
                    <Text variant="smallStrong" style={{ color: palette.midnight }}>{item.qty}× </Text>
                    <Text variant="small" style={{ color: palette.slate }}>{item.name}</Text>
                  </View>
                ))}
              </View>

              {/* Waypoints Mini list */}
              <View style={styles.feLegs}>
                {currentJob.waypoints.map((wp, index) => {
                  const isLast = index === currentJob.waypoints.length - 1;
                  const isFirst = index === 0;
                  
                  // Color dot based on type
                  const getDotColor = (type?: string) => {
                    if (type === 'you') return palette.slate;
                    if (type === 'pickup') return palette.amber;
                    if (type === 'drop') return palette.forest;
                    return isLast ? palette.forest : palette.slate;
                  };

                  // Format distance string
                  const formatDistance = (dist: string) => {
                    if (dist.includes('away') || dist.includes('total')) return dist;
                    return `${dist} away`;
                  };

                  return (
                    <View key={index} style={styles.flRow}>
                      <View style={styles.flRail}>
                        <View style={[styles.flDot, { backgroundColor: getDotColor(wp.type) }]} />
                        {!isLast && <View style={styles.flLine} />}
                      </View>
                      <View style={styles.flBody}>
                        <Text variant="microStrong" style={{ color: palette.slate, marginBottom: 0 }}>
                          {isFirst ? 'YOU → PICKUP' : isLast ? 'PICKUP → DROP' : 'WAYPOINT'}
                        </Text>
                        <Text variant="smallStrong" style={{ color: palette.midnight, marginBottom: 0 }}>
                          {wp.name}
                        </Text>
                        {wp.address ? (
                          <Text variant="small" style={{ color: palette.slate, marginTop: 1, marginBottom: 1 }}>
                            {wp.address}
                          </Text>
                        ) : null}
                        <Text variant="small" style={{ color: palette.forest, fontSize: 11, marginTop: 0 }}>
                          {formatDistance(wp.distance)}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>

              {/* Main action CTA inside sheet */}
              <TouchableOpacity
                style={[
                  styles.feCta,
                  ctaClass === 'arrived' && styles.feCtaArrived,
                  ctaClass === 'confirming' && styles.feCtaConfirming,
                ]}
                onPress={handleCtaPress}
                disabled={ctaClass === 'confirming'}
              >
                <Text
                  variant="bodyStrong"
                  style={[styles.feCtaText, ctaClass === 'arrived' && { color: palette.midnight }]}
                >
                  {ctaText}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.mapBase,
  },
  testNavbar: {
    backgroundColor: palette.darkSurface,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: palette.darkBorder,
    zIndex: 100,
  },
  testNavbarTitle: {
    color: palette.gold,
    fontSize: 9,
    letterSpacing: 1.5,
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  testNavScroll: {
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
  },
  testNavBtn: {
    backgroundColor: palette.whiteOverlayLight,
    borderWidth: 1,
    borderColor: palette.whiteOverlayBorder,
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  testNavBtnActive: {
    backgroundColor: palette.forest,
    borderColor: palette.forest,
  },
  testNavBtnText: {
    color: palette.whiteOverlay85,
    fontSize: 10,
  },
  testNavBtnTextActive: {
    color: palette.white,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPin: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 50,
  },
  pinBubble: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  pinTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderLeftColor: 'transparent',
    borderRightWidth: 6,
    borderRightColor: 'transparent',
    borderTopWidth: 8,
    marginTop: -1,
  },
  mapTopBanner: {
    position: 'absolute',
    top: 15,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 40,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  navBanner: {
    flex: 1,
    backgroundColor: palette.midnight,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 5,
  },
  navTurnIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  delayChip: {
    position: 'absolute',
    top: 75,
    left: '50%',
    transform: [{ translateX: -140 }],
    backgroundColor: palette.gold,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    zIndex: 40,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 4,
  },
  floatBar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 15,
    backgroundColor: palette.white,
    borderRadius: 18,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 36,
    elevation: 8,
    overflow: 'hidden',
    zIndex: 50,
  },
  floatCollapsedHeader: {
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  fcIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: palette.frost,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  liveIndicatorDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: palette.forest,
    borderWidth: 2,
    borderColor: palette.white,
  },
  fcInfo: {
    flex: 1,
    marginLeft: 12,
  },
  fcStatusText: {
    color: palette.forest,
    fontSize: 9.5,
    letterSpacing: 0.6,
  },
  fcTitleText: {
    color: palette.midnight,
    fontSize: 14.5,
    marginTop: 1,
  },
  fcEta: {
    alignItems: 'flex-end',
    marginRight: 10,
  },
  fcEtaValue: {
    color: palette.midnight,
    fontSize: 18,
  },
  fcChevron: {
    paddingLeft: 4,
  },
  expandedContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  feDivider: {
    height: 1,
    backgroundColor: palette.mist,
    marginVertical: 4,
  },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  vendorLogo: {
    width: 50,
    height: 50,
    borderRadius: 13,
    backgroundColor: palette.steel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorLogoText: {
    color: palette.white,
    fontSize: 18,
    fontFamily: 'Fraunces_600SemiBold',
  },
  vendorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  vendorName: {
    color: palette.midnight,
    fontSize: 15,
  },
  vendorAddr: {
    color: palette.slate,
    marginTop: 2,
  },
  vendorMeta: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 5,
  },
  callBtn: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderSummaryPanel: {
    backgroundColor: palette.paper,
    borderRadius: 13,
    padding: 12,
    marginTop: 14,
  },
  orderSummaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
    paddingBottom: 6,
  },
  orderItemRow: {
    flexDirection: 'row',
    paddingVertical: 3,
  },
  feLegs: {
    marginTop: 14,
    gap: 2,
  },
  flRow: {
    flexDirection: 'row',
  },
  flRail: {
    width: 16,
    alignItems: 'center',
    marginRight: 8,
  },
  flDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  flLine: {
    width: 2,
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: palette.mist,
    flex: 1,
    minHeight: 18,
    marginVertical: 2,
  },
  flBody: {
    flex: 1,
    paddingBottom: 6,
  },
  feCta: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  feCtaArrived: {
    backgroundColor: palette.amber,
  },
  feCtaConfirming: {
    backgroundColor: palette.mist,
  },
  feCtaText: {
    color: palette.white,
    fontSize: 15,
  },
});
