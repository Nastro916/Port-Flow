import React from 'react';
import { Linking, TouchableOpacity, Text } from 'react-native';

export default function ExternalLink({ url, children, style }) {
  return (
    <TouchableOpacity onPress={() => Linking.openURL(url)}>
      <Text style={style}>{children}</Text>
    </TouchableOpacity>
  );
}
