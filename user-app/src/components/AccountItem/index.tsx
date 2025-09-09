import {Colors} from 'configs';
import React, {memo} from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  Pressable,
} from 'react-native';

import Text from 'elements/Text';
import {useNavigation} from '@react-navigation/native';
import {speciality} from 'type/speciality';
import { useTheme } from 'configs/theme/ThemeProvider';
import {responsiveFontSize, responsiveScreenWidth} from 'react-native-responsive-dimensions';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ChevronRightIcon } from 'react-native-heroicons/solid';

import { CustomText } from 'components/Text/CustomText';
import Theme from 'style/Theme';
import FastImage from 'react-native-fast-image';

interface AccountItemProps {
  icon?: any;
  name?: string;
  isToggle?: boolean;
  number?: number;
  style?: ViewStyle;
  route?: any;
  switchValue?: boolean;
  params?:string,
  onValueChange?: () => void;
  onPress?: () => void;
  onPressSpecial?: (item: speciality) => void;
  itemSpecial?: speciality;
}

const AccountItem = memo(
  ({
    icon,
    name,
    onPress,
    route,
    itemSpecial,
    params,
    onPressSpecial,
  }: AccountItemProps) => {
    const {navigate} = useNavigation();
    const {theme} = useTheme();
    const _onPress = () => {
      if (route) {
        if(params){
          navigate(route,{name:params});
        }else{
          navigate(route);
        }
      }
      if (itemSpecial) {
        // @ts-ignore
        onPressSpecial(itemSpecial);
      }
      onPress && onPress();
    };
 

    const styles = StyleSheet.create({
      row: {
        flexDirection: 'row',
        gap:10
      },
      icon: {
        alignSelf: 'center',
        height: '100%',
        width: '100%',
        tintColor:Colors.primary
      },
      contentIcon: {
        width: responsiveScreenWidth(8),
        height: responsiveScreenWidth(8),
        borderRadius: responsiveScreenWidth(10),
        justifyContent: 'center',
        
      },
      middleView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // borderBottomWidth: name ==="Logout" ? 0 :1,
        paddingHorizontal: 5,
        paddingVertical: 20,
      },
    });
    
    return (
      <View>
      <Pressable
        style={[
          styles.middleView,
          {
            borderBottomColor: Colors.borderColor,
          },
        ]}
        onPress={_onPress}
       >
        <View style={[Theme.flexRow, styles.row]}>
          <View style={styles.contentIcon}>
            <Image resizeMode={FastImage.resizeMode.contain} source={icon} style={styles.icon} />
          </View>
          <CustomText style={{fontSize:responsiveFontSize(1.8),color:theme.headingText}} >
            {name}
          </CustomText>
        </View>

        <View>
        <View style={Theme.flexRow}>
              <ChevronRightIcon size={20} color={theme.headingText}/>
            </View>
        </View>
      </Pressable>
      </View>
    );
  },
);

export default AccountItem;

