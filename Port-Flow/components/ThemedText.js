import React from 'react';
import { Text } from 'react-native';
import useThemeColor from '../hooks/useThemeColor';

export default function ThemedText({ style, lightColor, darkColor, ...props }) {
  const color = useThemeColor(lightColor, darkColor);
  return <Text style={[{ color }, style]} {...props} />;
}
