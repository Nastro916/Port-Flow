import { useColorScheme } from 'react-native';

export default function useThemeColor(lightColor, darkColor) {
  const theme = useColorScheme();
  return theme === 'dark' ? darkColor : lightColor;
}
