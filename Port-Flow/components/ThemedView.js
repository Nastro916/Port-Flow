import React from 'react';
import { View } from 'react-native';
import useThemeColor from '../hooks/useThemeColor';

export default function ThemedView({ style, lightColor, darkColor, ...props }) {
  const backgroundColor = useThemeColor(lightColor, darkColor);
  return <View style={[{ backgroundColor }, style]} {...props} />;
}
