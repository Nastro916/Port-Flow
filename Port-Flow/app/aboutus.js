import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback,
  StatusBar,
  TextInput,
  Dimensions,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function AboutUsScreen() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  // Hamburger animation
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-250)).current;

  const toggleMenu = () => {
    Animated.timing(rotateAnim, {
      toValue: menuOpen ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    toggleSlideMenu(!menuOpen);
  };

  const toggleSlideMenu = (open) => {
    Animated.timing(slideAnim, {
      toValue: open ? 0 : -250,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMenuOpen(open));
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
          <Text style={styles.headerTitle}>About Us</Text>
        </View>
        <Text style={styles.floatingIcon}>🔍</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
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

      {/* Content */}
      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
        {/* Mission Section */}
        <View style={styles.section}>
          <Text style={styles.heading}>Our Mission</Text>
          <Text style={styles.body}>
            PortFlow Connect was founded on the principle that modern maritime logistics in Africa deserve to be efficient, transparent, and digitally-driven. Our mission is to transform the traditional, paper-based port ecosystem by connecting all stakeholders through a smart, centralized platform. We aim to reduce congestion, eliminate delays, and empower businesses with real-time information.
          </Text>
        </View>

        {/* Team Section */}
        <View style={styles.section}>
          <Text style={styles.heading}>The Team</Text>
          <Text style={styles.body}>
            PortFlow Connect is the result of a comprehensive academic project by second-year Transport Economics students at The University of Johannesburg. This platform was developed to apply theoretical knowledge to real-world industry challenges.
          </Text>
          <Image
            source={require('../assets/team.jpg')}
            style={styles.teamImage}
            resizeMode="cover"
          />
        </View>

        {/* Future Vision Section */}
        <View style={styles.section}>
          <Text style={styles.heading}>Our Future Vision</Text>
          <Text style={styles.body}>
            We envision a future where this platform integrates predictive analytics on port congestion, and a fully functional mobile application allows seafarers and drivers to manage logistics on the go. Our goal is to continue evolving the platform to meet the growing demands of a dynamic and technology-driven maritime industry.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 10 },
  hamburger: { fontSize: 28, color: 'white', marginRight: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  floatingIcon: { fontSize: 22, color: 'white', marginLeft: 10 },

  searchContainer: { marginHorizontal: 20, marginBottom: 10 },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: 'white',
    fontSize: 16,
  },

  sideMenu: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 250, backgroundColor: 'black', paddingTop: 100, zIndex: 10 },
  menuItem: { paddingVertical: 20, paddingHorizontal: 20 },
  menuText: { color: 'white', fontSize: 18 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'black', zIndex: 5 },

  scrollContainer: { flex: 1 },
  scrollContent: { padding: 20 },
  section: { marginBottom: 30 },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  body: { fontSize: 16, color: '#fff', lineHeight: 22 },
  teamImage: { width: '100%', height: 200, borderRadius: 15, marginTop: 15 },
});
