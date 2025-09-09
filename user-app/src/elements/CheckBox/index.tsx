import React, { memo } from "react";
import {
  View,
  StyleSheet,
  Image,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import Text from "elements/Text";
import Theme from "style/Theme";
import { ICON } from "images/Icon";
import { CheckIcon } from "react-native-heroicons/solid";
import { Colors } from "configs";
import Entypo from "react-native-vector-icons/Entypo"
import Ionicons from "react-native-vector-icons/Ionicons"
import { useTheme } from "configs/theme/ThemeProvider";
interface CheckBoxProps {
  icon?: string
  isCheck?: boolean | number;
  style?: ViewStyle;
  size?:number;
  onPress?: () => void;
  isRounded?: boolean;
  borderColor?: string
}

const CheckBox = memo(
  ({ isCheck, style, onPress, isRounded, icon,size=20, borderColor="#979797"}: CheckBoxProps) => {
    const {theme} = useTheme()
    return (
      <TouchableOpacity
        activeOpacity={0.54}
        style={{ ...Theme.icons, ...Theme.center, ...style }}
        onPress={onPress}
      >
        {isCheck ? (
          <View>
            {isRounded ? (
             <Ionicons name="checkmark-circle" color={Colors.primary} size={size}/>
            ) : (
              <CheckIcon
              name="checkcircle"
              size={size}
              color={'#fff'}
              style={{borderRadius:3,backgroundColor:Colors.Malachite}}
            />
            )}
          </View>
        ) : (
          <View>
            {isRounded ? (
              <Entypo name="circle" size={size} color={theme.headingText}/>
            ) :
              style ?
                (<View />)
                :
                (
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderColor:borderColor,
                      borderRadius: 3,
                      borderWidth: 1,
                    }}
                  />
                )}
          </View>
        )}
      </TouchableOpacity>
    );
  }
);

export default CheckBox;

const styles = StyleSheet.create({
  container: {},
});
