import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Text, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AnimationScreen() {
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    Animated.timing(slideAnim, { toValue: 0, duration: 2000, useNativeDriver: true }).start(() => {
      setTimeout(() => router.replace('/home'), 2000);
    });
  }, []);

  return (
    <LinearGradient colors={['#00695c', '#004d40']} style={styles.container}>
      <Animated.Text style={[styles.text, { transform: [{ translateY: slideAnim }] }]}>
        Welcome to Port Flow Connect
      </Animated.Text>
      <Animated.Text style={[styles.subtext, { transform: [{ translateY: slideAnim }] }]}>
        Connecting ports, containers, and logistics in real-time
      </Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 32, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 20 },
  subtext: { fontSize: 18, color: 'white', textAlign: 'center', paddingHorizontal: 20 },
});
