import {Colors} from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import React from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {responsiveHeight} from 'react-native-responsive-dimensions';
// assuming ButtonIconHeader is a separate component

interface GradientContainerProps {

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
  borderRadius?: boolean;
  className?:string
}

const GradientContainer: React.FC<GradientContainerProps> = ({
  borderRadius,
  style,
  children,
  className=" "
}) => {
  return (
    <LinearGradient 
    className={className}
      colors={['#007BFF', '#00BFFF']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      useAngle={true}
      angle={86.3}
      style={[
        {
          borderBottomLeftRadius: !borderRadius ? 0 : 20,
          borderBottomRightRadius: !borderRadius ? 0 : 20,
          elevation: 10,
          paddingTop: 10,
        },
        style, // merge with parent style
      ]}>
      <View
        style={[
          {
            alignItems: 'flex-start',
            paddingBottom: 10,
            elevation: 5,
          },
        ]}>
        {children}
      </View>
    </LinearGradient>
  );
};

export default GradientContainer;
