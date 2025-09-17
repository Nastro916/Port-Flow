// components/Hello.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Hello({ name = 'friend' }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Hello, {name} 👋</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginBottom: 12, padding: 10, borderRadius: 8, backgroundColor: '#f2f2f2' },
  text: { fontSize: 16 }
});
