import { useTheme } from 'configs/theme/ThemeProvider';
import React from 'react';
import { StatusBar } from 'react-native';

type CustomStatusBarProps = {
  isBlurred: boolean;
  isDarkMode: boolean;
};

const CustomStatusBar: React.FC<CustomStatusBarProps> = ({ isBlurred }) => {
  const {isDarkMode, theme} = useTheme();
  return (
    <StatusBar
      backgroundColor={isBlurred 
        ? (isDarkMode ? theme.glassBackground: 'rgba(255, 255, 255, 0.4)')
        : 'transparent'}
      barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      translucent={true}
    />
  );
};

export default CustomStatusBar;