import React from 'react';
import { TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function HapticTab({ onPress, children, ...props }) {
  return (
    <TouchableOpacity
      {...props}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onPress && onPress();
      }}
    >
      {children}
    </TouchableOpacity>
  );
}
