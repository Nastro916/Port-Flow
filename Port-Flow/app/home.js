import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  TouchableWithoutFeedback,
  TextInput,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  // Hamburger animation
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    Animated.timing(rotateAnim, {
      toValue: menuOpen ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    toggleSlideMenu(!menuOpen);
  };

  const slideAnim = useRef(new Animated.Value(-250)).current;
  const toggleSlideMenu = (open) => {
    Animated.timing(slideAnim, {
      toValue: open ? 0 : -250,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMenuOpen(open));
  };

  // Floating icons animation
  const icons = ['🚢', '📦', '🗺️', '⚓', '🚛'];
  const floatingAnim = useRef(icons.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    icons.forEach((_, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(floatingAnim[i], { toValue: -15, duration: 1800 + i * 200, useNativeDriver: true }),
          Animated.timing(floatingAnim[i], { toValue: 15, duration: 1800 + i * 200, useNativeDriver: true }),
        ])
      ).start();
    });
  }, []);

  // Dashboard items
  const dashboardItems = [
    {
      id: 1,
      title: 'Real-Time Cargo Visibility',
      description:
        'Track your shipments from vessel arrival to final delivery with live, accurate status updates, eliminating guesswork and constant phone calls.',
      icon: '📦',
      status: 'live',
    },
    {
      id: 2,
      title: 'Port Congestion Monitoring',
      description:
        'Get live visual updates on port traffic levels, allowing trucking companies to optimize routes and avoid costly delays.',
      icon: '🗺️',
      status: 'live',
    },
    {
      id: 3,
      title: 'Automated Alerts',
      description:
        'Receive instant email notifications when your cargo status changes, ensuring you are always in the loop without having to manually check.',
      icon: '🔔',
      status: 'warning',
    },
  ];

  const filteredItems = dashboardItems.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const cardAnim = useRef(filteredItems.map(() => new Animated.Value(100))).current;
  useEffect(() => {
    Animated.stagger(
      150,
      cardAnim.map((anim) =>
        Animated.timing(anim, { toValue: 0, duration: 600, useNativeDriver: true, easing: Easing.out(Easing.ease) })
      )
    ).start();
  }, [searchText]);

  const StatusIndicator = ({ status }) => {
    const pulseAnim = useRef(new Animated.Value(1)).current;
    useEffect(() => {
      if (status === 'live') {
        Animated.loop(
          Animated.sequence([
            Animated.timing(pulseAnim, { toValue: 1.5, duration: 800, useNativeDriver: true }),
            Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
          ])
        ).start();
      }
    }, []);
    return (
      <Animated.View
        style={[
          styles.statusIndicator,
          status === 'live' ? styles.statusLive : styles.statusWarning,
          status === 'live' && { transform: [{ scale: pulseAnim }] },
        ]}
      />
    );
  };

  // Expandable card state
  const [expandedCard, setExpandedCard] = useState(null);
  const expandAnim = useRef(filteredItems.map(() => new Animated.Value(0))).current;

  const DashboardCard = ({ item, index }) => {
    const isExpanded = expandedCard === item.id;

    const toggleExpand = () => {
      if (isExpanded) {
        Animated.timing(expandAnim[index], { toValue: 0, duration: 300, useNativeDriver: false }).start();
        setExpandedCard(null);
      } else {
        // Collapse others
        expandAnim.forEach((anim, i) => {
          if (i !== index) Animated.timing(anim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
        });
        Animated.timing(expandAnim[index], { toValue: 1, duration: 300, useNativeDriver: false }).start();
        setExpandedCard(item.id);
      }
    };

    const extraHeight = expandAnim[index].interpolate({ inputRange: [0, 1], outputRange: [0, 120] });
    const glowOpacity = expandAnim[index].interpolate({ inputRange: [0, 1], outputRange: [0, 0.3] });

    return (
      <Animated.View
        style={{
          transform: [{ translateY: cardAnim[index] }],
          opacity: cardAnim[index].interpolate({ inputRange: [0, 100], outputRange: [1, 0] }),
          marginBottom: 20,
        }}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.card}
          onPress={toggleExpand}
        >
          {/* Glow overlay */}
          <Animated.View style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: '#00bfa5',
            borderRadius: 20,
            opacity: glowOpacity,
          }} />
          
          <LinearGradient
            colors={['#004d40', '#00796b']}
            style={styles.cardHeaderGradient}
          >
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <StatusIndicator status={item.status} />
          </LinearGradient>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardDescription}>{item.description}</Text>

          {/* Extra expandable info */}
          <Animated.View style={{ height: extraHeight, overflow: 'hidden', marginTop: 10 }}>
            <Text style={{ color: '#004d40', fontSize: 14, lineHeight: 18 }}>
              Additional Info: Lorem ipsum dolor sit amet, consectetur adipiscing elit.{"\n"}
              Real-time updates, alerts, and port analytics.
            </Text>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <LinearGradient colors={['#004d40', '#00695c', '#00796b']} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#004d40" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleMenu}>
          <Animated.Text style={[styles.hamburger, { transform: [{ rotate: rotateInterpolate }] }]}>
            ☰
          </Animated.Text>
        </TouchableOpacity>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={styles.headerTitle}>Port Flow Connect</Text>
          <Text style={styles.headerSubtitle}>Smart Logistics for African Ports</Text>
        </View>
        <Text style={styles.floatingIcon}>🔍</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search dashboard..."
          placeholderTextColor="#b2dfdb"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Floating icons */}
      {icons.map((icon, i) => (
        <Animated.Text
          key={i}
          style={[
            styles.floatingIconAnimated,
            { transform: [{ translateY: floatingAnim[i] }], left: 20 + i * 60, top: 100 + (i % 2) * 30, color: i % 2 === 0 ? '#80cbc4' : '#b2dfdb' },
          ]}
        >
          {icon}
        </Animated.Text>
      ))}

      {/* Side Menu */}
      <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
        {[{ label: 'Features', path: 'features' },
        { label: 'Dashboard', path: 'dashboard' },
        { label: 'About Us', path: 'aboutus' }, // matches about.js
        { label: 'Contact', path: 'contact' },
    ].map((item, i) => (
        <TouchableOpacity
            key={i}
            style={styles.menuItem}
            onPress={() => {
                toggleSlideMenu(false);
                router.push(`/${item.path}`);
            }}
        >
            <Text style={styles.menuText}>{item.label}</Text>
        </TouchableOpacity>
    ))}

      </Animated.View>

      {menuOpen && (
        <TouchableWithoutFeedback onPress={() => toggleSlideMenu(false)}>
          <Animated.View
            style={[
              styles.overlay,
              {
                opacity: slideAnim.interpolate({
                  inputRange: [-250, 0],
                  outputRange: [0, 0.4],
                  extrapolate: 'clamp',
                }),
              },
            ]}
          />
        </TouchableWithoutFeedback>
      )}

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>247</Text>
            <Text style={styles.statLabel}>Active Containers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>23min</Text>
            <Text style={styles.statLabel}>Avg Wait Time</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>78%</Text>
            <Text style={styles.statLabel}>Terminal Capacity</Text>
          </View>
        </View>

        <View style={styles.cardsContainer}>
          {filteredItems.map((item, index) => (
            <DashboardCard key={item.id} item={item} index={index} />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 10 },
  hamburger: { fontSize: 28, color: 'white', marginRight: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  headerSubtitle: { fontSize: 14, color: '#b2dfdb' },
  floatingIcon: { fontSize: 22, color: 'white', marginLeft: 10 },
  floatingIconAnimated: { position: 'absolute', fontSize: 28, opacity: 0.5 },

  searchContainer: { marginHorizontal: 20, marginBottom: 10 },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: 'white',
    fontSize: 16,
  },

  sideMenu: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 250, backgroundColor: '#000', paddingTop: 100, zIndex: 10 },
  menuItem: { paddingVertical: 20, paddingHorizontal: 20 },
  menuText: { color: 'white', fontSize: 18 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'black', zIndex: 5 },

  scrollContainer: { flex: 1 },
  scrollContent: { paddingBottom: 20 },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 15,
    paddingVertical: 20,
  },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  statLabel: { fontSize: 12, color: '#b2dfdb', marginTop: 4 },

  cardsContainer: { paddingHorizontal: 20, paddingTop: 20 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#004d40',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  cardHeaderGradient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderRadius: 15,
    marginBottom: 12,
  },
  cardIcon: { fontSize: 32, marginRight: 12 },
  statusIndicator: { width: 14, height: 14, borderRadius: 7 },
  statusLive: { backgroundColor: '#00bfa5' },
  statusWarning: { backgroundColor: '#ffb300' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#004d40', marginBottom: 8 },
  cardDescription: { fontSize: 14, color: '#00796b', lineHeight: 20 },
});
