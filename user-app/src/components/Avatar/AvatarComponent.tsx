import { Colors } from 'configs';
import useLoadTheme from 'hooks/useLoadTheme';
import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType, ViewStyle } from 'react-native';
import FastImage from 'react-native-fast-image';

interface AvatarProps {
  name?: string | undefined;
  size?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  textColor?: string;
  className?: string,
  borderRadius?: number; // New prop for border radius
 imageSource?: ImageSourcePropType | undefined;
  style?:ViewStyle
 
}


const AvatarComponent: React.FC<AvatarProps> = ({
  name,
  size = 50,
  backgroundColor,
  textColor = Colors.White,
  imageSource,
  borderWidth,
  className,
  borderRadius=size, // Added borderRadius prop
  borderColor,
  style
}) => {
  // const [theme] = useLoadTheme();
  // Extracting the first character of the name
  const initial = name ? name.split(' ')[0].charAt(0).toUpperCase() : '';
  // backgroundColor = theme?.primaryColor
  return (
    <View className={className}
      style={[
        styles.avatarContainer,
        { width: size, height: size,   borderRadius:borderRadius? borderRadius: size,  
          backgroundColor:Colors.primary,
        borderColor,
        borderWidth,
      ...style
      },
      ]}
    >
      {imageSource && imageSource?.uri ? (
        <FastImage resizeMode={FastImage.resizeMode.contain} source={imageSource} style={[styles.image, { borderRadius:borderRadius }]} />
      ) : (
        <Text style={[styles.text, { color: textColor, fontSize: size * 0.4 }]}>
          {initial}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  text: {
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: '100%',
    // borderRadius: 999,
  },
});

export default AvatarComponent;
