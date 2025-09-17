import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
  TextInput,
  TouchableWithoutFeedback,
  Easing,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function FeaturesScreen() {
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

  // Sections
  const sections = [
    {
      heading: 'Real-Time Cargo Visibility',
      subheading: "Eliminating the Logistics 'black hole'",
      body: [
        "Lack of visibility creates constant uncertainty and manual tracking.",
        "Solution: A unified, real-time view of every container’s journey using a live Google Sheet as the single source of truth.",
      ],
      image: require('../assets/feature_sheets.png'),
    },
    {
      heading: 'Automated Alerts',
      subheading: 'Proactive Communication, Not Reactive.',
      body: [
        'Manual communication often leads to missed messages and delays.',
        'Solution: Automated emails using Google Apps Script to notify stakeholders instantly when statuses change.',
      ],
      image: require('../assets/feature_alerts.png'),
    },
    {
      heading: 'Port Congestion Monitoring',
      subheading: 'Navigating the Port with Confidence.',
      body: [
        'Trucking companies lose time and fuel to port gate bottlenecks.',
        'Solution: Embedded live Google Maps powered by sheet-based data visualizes real-time congestion, enabling smarter route planning.',
      ],
      image: require('../assets/feature_map.png'),
    },
  ];

  // Filter sections by search
  const filteredSections = sections.filter((sec) =>
    (sec.heading + ' ' + sec.subheading + ' ' + sec.body.join(' '))
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <View style={styles.container}>
      {/* Hamburger & Search Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleMenu}>
          <Animated.Text
            style={[styles.hamburger, { transform: [{ rotate: rotateInterpolate }] }]}
          >
            ☰
          </Animated.Text>
        </TouchableOpacity>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={styles.headerTitle}>Features</Text>
        </View>
        <TextInput
          placeholder="Search..."
          placeholderTextColor="#b2dfdb"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Side Menu */}
      <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
        {['Home', 'Features', 'Dashboard', 'About Us', 'Contact'].map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.menuItem}
            onPress={() => {
              toggleSlideMenu(false);
              router.push(`/${item.toLowerCase().replace(/ /g, '')}`);
            }}
          >
            <Text style={styles.menuText}>{item}</Text>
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

      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.content}>
        {filteredSections.map((sec, i) => (
          <View key={i} style={styles.section}>
            <Text style={styles.heading}>{sec.heading}</Text>
            <Text style={styles.subheading}>{sec.subheading}</Text>
            {sec.body.map((b, idx) => (
              <Text key={idx} style={styles.body}>
                {b}
              </Text>
            ))}
            <Image source={sec.image} style={styles.image} resizeMode="contain" />
          </View>
        ))}
        {filteredSections.length === 0 && (
          <Text style={{ color: '#004d40', fontSize: 16, textAlign: 'center', marginTop: 50 }}>
            No results found
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0f7f7' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: '#004d40', // different from page background
  },
  hamburger: { fontSize: 28, color: 'black', marginRight: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: 'white',
    fontSize: 14,
    width: 120,
  },
  sideMenu: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 250, backgroundColor: 'black', paddingTop: 100, zIndex: 10 },
  menuItem: { paddingVertical: 20, paddingHorizontal: 20 },
  menuText: { color: 'white', fontSize: 18 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'black', zIndex: 5 },
  scrollContainer: { flex: 1 },
  content: { padding: 20 },
  section: { marginBottom: 30 },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#004d40', marginBottom: 4 },
  subheading: { fontSize: 18, color: '#00796b', marginBottom: 8 },
  body: { fontSize: 14, color: '#004d40', marginBottom: 8, lineHeight: 20 },
  image: { width: '100%', height: 150, marginTop: 10, borderRadius: 10 },
});
