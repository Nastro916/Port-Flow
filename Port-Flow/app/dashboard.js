import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  TouchableWithoutFeedback,
  Dimensions,
  StatusBar,
  Image,
  Animated, // <- make sure this is here
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';


const { width } = Dimensions.get('window');

export default function DashboardScreen() {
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
          <Text style={styles.headerTitle}>Dashboard</Text>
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

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Port Congestion Map */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Port Congestion Status</Text>
          <Image
            source={require('../assets/port_map.png')} // Replace with your static map image
            style={styles.map}
            resizeMode="cover"
          />
        </View>

        {/* Live Cargo Tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Live Cargo Tracker</Text>
          <Image
            source={require('../assets/cargo_tracker.png')}
            style={styles.imagePlaceholder}
            resizeMode="contain"
          />
        </View>

        {/* Digital Gate Pass */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Digital Gate Pass</Text>
          <Image
            source={require('../assets/gate_pass.png')}
            style={styles.imagePlaceholder}
            resizeMode="contain"
          />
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
  section: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 10,
    elevation: 3,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  map: { height: 200, width: '100%', borderRadius: 5 },
  imagePlaceholder: { height: 200, width: '100%', borderRadius: 10 },
});
