import {
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useLayoutEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {Colors} from 'configs';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import useCustomHeader from 'hooks/useCustomHeader';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import Header from 'components/Header/Header';
import {CustomText} from 'components/Text/CustomText';
import {hexToRgba} from 'configs/Colors';

const MedicalServiceDetails = () => {
  const {
    params: {item},
  } = useRoute();

  const {setOptions} = useNavigation();
  const [isBlurred, setIsBlurred] = useState(false);
  const {theme, isDarkMode} = useTheme();

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  // useCustomHeader("Health ATM Services",isBlurred);
  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        flex: 1,
        paddingTop: responsiveHeight(6),
      }}
      blurRadius={10}
      className="px-4  ">
      <Header
        tintColor={theme.headingText}
        borderColor={theme.headingText}
        titleColor={theme.headingText}
        title="Health ATM Services"
        style={{paddingVertical: responsiveHeight(1)}}
      />
      <ScrollView
        onScroll={handleScroll}
        className="flex-1"
        showsVerticalScrollIndicator={false}>
        <StatusBar
          backgroundColor={
            isBlurred
              ? isDarkMode
                ? 'rgba(0, 0, 0, 0.4)'
                : 'rgba(255, 255, 255, 0.4)'
              : 'transparent'
          }
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          translucent={true}
        />
        <View className=" items-center mt-2 mb-3 ">
          <Pressable
            style={{
              flexDirection: 'row',
              paddingHorizontal: 10,
              elevation: 4,
              backgroundColor: theme.glassBackground,
              borderWidth: 1,
              borderColor: theme.borderTransparent,
            }}
            className={`mt-2   items-center py-5  w-full shadow rounded-lg `}>
            {item?.icon_url ? (
              <Image
                source={{uri: item?.icon_url}}
                style={{height: 80, width: 80}}
                resizeMode="contain"
              />
            ) : null}

            <View className="ml-3 flex-1 ">
              <CustomText
                fontWeight="semibold"
                style={{
                  fontSize: responsiveFontSize(2),
                  color: theme.headingText,
                }}>
                {item?.name}
              </CustomText>
              <CustomText
                className=" py-1 "
                style={{
                  fontSize: responsiveFontSize(1.6),
                  color: theme.subText,
                }}>
                {item?.description}
              </CustomText>
            </View>
          </Pressable>
        </View>
        <View className="  mb-4 justify-center">
          {item?.parameter?.map((item: any, index: number) => (
            <View
              key={index}
              className={`justify-center   rounded-lg  mb-2  `}
              style={{
                backgroundColor: theme.glassBackground,
                borderWidth: 1,
                borderColor: theme.borderTransparent,
              }}>
              <Pressable className="flex-row items-center gap-3 py-3 px-4">
                {item?.icon_url ? (
                  <View
                    className="p-4 rounded-full"
                    style={{backgroundColor: hexToRgba(Colors.primary, 0.2)}}>
                    <Image
                      source={{uri: item?.icon_url}}
                      style={{height: 50, width: 50}}
                      resizeMode="contain"
                      tintColor={Colors.primary}
                    />
                  </View>
                ) : null}

                <CustomText
                  style={{
                    fontSize: responsiveFontSize(2),
                    color: theme.headingText,
                  }}>
                  {item.name}
                </CustomText>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default MedicalServiceDetails;
