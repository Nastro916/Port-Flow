import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function TabBarBackground({ style }) {
  return <View style={[styles.container, style]} />;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
});
