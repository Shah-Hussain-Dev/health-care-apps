import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {Colors} from 'configs';
import {useTheme} from 'configs/theme/ThemeProvider';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import useLoadTheme from 'hooks/useLoadTheme';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import React from 'react';
import {View, StyleProp, ViewStyle, ImageBackground} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {getStatusBarHeightForAll} from 'style/Theme';
// assuming ButtonIconHeader is a separate component

interface HeaderGradientProps {
  title?: string;
  titleColor?: string;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
  borderRadius?: boolean;
  isIcon?: boolean;
}

const HeaderGradient: React.FC<HeaderGradientProps> = ({
  borderRadius,
  title,
  style,
  titleColor,
  children,
  isIcon = true,
}) => {
  const {isDarkMode, theme} = useTheme();
  return (
    <ImageBackground
      blurRadius={10}
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{paddingTop: (getStatusBarHeightForAll || 0) - 15}}>
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
      <View
        style={[
          {
            alignItems: 'flex-start',
            paddingBottom: 10,
          },
        ]}>
        {isIcon ? (
          <ButtonIconHeader
            title={title}
            titleColor={theme.headingText}
            backgroundColor="transparent"
            borderColor={theme.headingText}
            tintColor={theme.headingText}
            marginLeft={13}
          />
        ) : null}
        <View>{children}</View>
      </View>
    </ImageBackground>
  );
};

export default HeaderGradient;
