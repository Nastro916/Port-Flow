import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 1500, useNativeDriver: true }).start(() => {
      setTimeout(() => router.replace('/animation'), 1000);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.logo, { opacity: fadeAnim }]}>Port Flow Connect</Animated.Text>
      <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>Smart Logistics for African Ports</Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00695c', justifyContent: 'center', alignItems: 'center' },
  logo: { fontSize: 36, fontWeight: 'bold', color: 'white' },
  subtitle: { fontSize: 18, color: 'white', marginTop: 10 },
});
