// src/components/common/Button.tsx

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import useVendorTheme from 'redux/hooks/useVendorTheme';


interface ButtonProps {
  title: string;
  onPress: () => void;
}

const Button: React.FC<ButtonProps> = ({ title, onPress }) => {
  const theme = useVendorTheme();
  

  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: theme.primaryColor }]} onPress={onPress}>
      <Text style={[styles.buttonText, { color: theme.secondaryColor }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
  },
});

export default Button;
