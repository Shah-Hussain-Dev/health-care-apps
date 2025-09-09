import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet, Image } from 'react-native';
import Text from 'elements/Text';
import Theme from 'style/Theme';
import { ICON } from 'images/Icon';
import { Colors, Routes } from 'configs';
import { useNavigation } from '@react-navigation/native';

interface ServiceItemProps {
  style?: any;
  color?: string;
  title?: string;
  icon?: string;
  doctor?: [];
  route?: any;
  onPress?: () => void;
}

const ServiceItem = memo(
  ({ color, title, icon, style, doctor, route, onPress }: ServiceItemProps) => {
    const { navigate } = useNavigation();
    const _onPress = React.useCallback(() => {
      onPress && onPress();
      navigate(route, { doctor });
    }, []);

    return (
      <TouchableOpacity
        onPress={_onPress}
        activeOpacity={0.54}
        style={[styles.container, { backgroundColor: color }, style]}>
           <Text
          white
          bold
          size={15}
          lineHeight={14}
         
          color={Colors.White}
          marginTop={8}>
          {title}
         {/* <Image source={ICON[`${icon}`]} /> */}
       
        </Text>
      </TouchableOpacity>
    );
  },
);

export default ServiceItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation:4,
    width: '100%',
    flexDirection: 'row',
    ...Theme.center,
    paddingVertical: 12,
    borderRadius: 8,
  },
});
