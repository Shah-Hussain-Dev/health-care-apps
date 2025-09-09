// Badge.tsx
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { hexToRgba } from 'configs/Colors';
import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';


interface BadgeProps {
  label: string;
  onPress?: () => void;
  color?: string; // default = Colors.Malachite
  style?: ViewStyle;
  iconName?: string;
  showIcon?: boolean;
  iconPosition?: 'left' | 'right'; // default = right
}

const Badge: React.FC<BadgeProps> = ({
  label,
  onPress,
  color = Colors.Malachite,
  style,
  iconName = 'arrow-forward-outline',
  showIcon = true,
  iconPosition = 'right',
}) => {
  return (
    <Pressable
      style={[
        styles.badge,
        {
          backgroundColor: hexToRgba(color, 0.1),
          borderColor: color,
        },
        style,
      ]}
      onPress={onPress}
      disabled={!onPress} // non-clickable if no onPress
    >
      {showIcon && iconPosition === 'left' && (
        <Ionicons name={iconName} size={12} color={color} style={styles.icon} />
      )}

      <CustomText style={[styles.text, { color }]}>{label}</CustomText>

      {showIcon && iconPosition === 'right' && (
        <Ionicons name={iconName} size={12} color={color} style={styles.icon} />
      )}
    </Pressable>
  );
};

export default Badge;

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 50,
    borderWidth: 1,
    marginTop: 4,
    gap: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
  icon: {
    marginHorizontal: 2,
  },
});
