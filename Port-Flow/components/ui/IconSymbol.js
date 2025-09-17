// Fallback for using MaterialIcons on Android and web.

import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Mapping SF Symbols to Material Icons
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
};

/**
 * An icon component that uses Material Icons on Android and web.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export default function IconSymbol({ name, size = 24, color, style }) {
  const iconName = MAPPING[name] || 'help'; // fallback icon
  return <MaterialIcons name={iconName} size={size} color={color} style={style} />;
}
