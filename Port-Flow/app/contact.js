import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback,
  StatusBar,
  TextInput,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { FontAwesome, MaterialIcons, Entypo } from '@expo/vector-icons';

export default function ContactUsScreen() {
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

  const makeCall = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const sendEmail = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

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
          <Text style={styles.headerTitle}>Contact Us</Text>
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
        {/* Colleague Contacts */}
        <View style={styles.section}>
          <Text style={styles.heading}>Colleagues</Text>
          <TouchableOpacity style={styles.contactCard} onPress={() => makeCall('0631681623')}>
            <FontAwesome name="phone" size={24} color="#fff" style={{ marginRight: 15 }} />
            <View>
              <Text style={styles.contactName}>Nhlanhla</Text>
              <Text style={styles.contactNumber}>063 168 1623</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard} onPress={() => makeCall('0699948426')}>
            <FontAwesome name="phone" size={24} color="#fff" style={{ marginRight: 15 }} />
            <View>
              <Text style={styles.contactName}>Oarabile</Text>
              <Text style={styles.contactNumber}>069 994 8426</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Office Contact */}
        <View style={styles.section}>
          <Text style={styles.heading}>Office Contact</Text>
          <TouchableOpacity style={styles.contactCard} onPress={() => sendEmail('support@portflowconnect.com')}>
            <MaterialIcons name="email" size={24} color="#fff" style={{ marginRight: 15 }} />
            <Text style={styles.body}> infoportflowconnect2025@gmail.com</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard} onPress={() => makeCall('0111234567')}>
            <FontAwesome name="phone" size={24} color="#fff" style={{ marginRight: 15 }} />
            <Text style={styles.body}>011 123 4567</Text>
          </TouchableOpacity>

          <View style={styles.contactCard}>
            <Entypo name="location-pin" size={24} color="#fff" style={{ marginRight: 15 }} />
            <Text style={styles.body}>Port of Durban, South Africa.</Text>
          </View>
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <Text style={styles.heading}>Connect With Us</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
            <TouchableOpacity onPress={() => Linking.openURL('https://facebook.com')}>
              <FontAwesome name="facebook-square" size={32} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://twitter.com')}>
              <FontAwesome name="twitter-square" size={32} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://linkedin.com')}>
              <FontAwesome name="linkedin-square" size={32} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://instagram.com')}>
              <FontAwesome name="instagram" size={32} color="#fff" />
            </TouchableOpacity>
          </View>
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
  contactCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: 15, borderRadius: 10, marginBottom: 10 },
  contactName: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  contactNumber: { fontSize: 16, color: '#fff', marginTop: 2 },
});
