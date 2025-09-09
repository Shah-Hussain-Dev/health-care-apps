import {useNavigation} from '@react-navigation/native';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import Header from 'components/Header/Header';
import {productsData} from 'configs/Data';
import Fonts from 'configs/Fonts';
import {useTheme} from 'configs/theme/ThemeProvider';
import {IMAGE} from 'images/Image';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {StackNavigation} from 'navigation';
import React, {memo, useRef, useState} from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import Carousel from 'react-native-reanimated-carousel';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const AboutUs = () => {
  const {t} =useTranslation();
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  const [isBlurred, setIsBlurred] = useState(false);
  const {navigate, setOptions} = useNavigation<StackNavigation>();
  const refRBSheet: React.MutableRefObject<any> = useRef();
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const productsDataFromJSON = t("screens.about_us.our_products.products_data", { returnObjects: true }) as {
  title: string;
  description: string;
}[];
  // useCustomHeader("About YoloHealth")
//  const  productsData = [
//   {
//     id:1,
//     name: t("screens.about_us.our_products.products_data[0].title"),
//     description:t("screens.about_us.our_products.products_data[0].description"),
//     link: 'https://yolohealth.in/healthatm-advanced',
//     img:IMAGE.atm_five,
//     isModelAvailable:true,
//   },
//   {
//     id:2,
//     name:  t("screens.about_us.our_products.products_data[1].title"),
//     description:t("screens.about_us.our_products.products_data[0].description"),
//     link: 'https://yolohealth.in/health-bag',
//     img:IMAGE.atm_two,
//     isModelAvailable:true,
//   },
//   {
//     id:3,
//    name:  t("screens.about_us.our_products.products_data[2].title"),
//     description:t("screens.about_us.our_products.products_data[2].description"),
//     link: 'https://yolohealth.in/mobile-medical-unit/',
//     img:IMAGE.atm_three,
//     isModelAvailable:true,
//   },
//   // {
//   //   name: 'Yolo Kompact',
//   //   description:
//   //     '34 Test Parameters. Made for use at clinics, small nursing homes, B2B sales, and self-health monitoring at homes.',
//   //   link: 'https://yolohealth.in/',
//   //   img:IMAGE.atm_one,
//   // },
//   {
//     id:4,
//     name:t("screens.about_us.our_products.products_data[3].title"),
//     description:t("screens.about_us.our_products.products_data[3].description"),
//     link: 'https://yolohealth.in/healthatm-basic/',
//     img:IMAGE.atm_one,
//     isModelAvailable:true,
//   },
// ];
const productsData = productsDataFromJSON.map((product, index) => ({
  id: index + 1,
  name: product.title,
  description: product.description,
  link: [
    'https://yolohealth.in/healthatm-advanced',
    'https://yolohealth.in/health-bag',
    'https://yolohealth.in/mobile-medical-unit/',
    'https://yolohealth.in/healthatm-basic/',
  ][index],
  img: [
    IMAGE.atm_five,
    IMAGE.atm_two,
    IMAGE.atm_three,
    IMAGE.atm_one,
  ][index],
  isModelAvailable: true,
}));

  return (
    <View>
      <ScrollView
        scrollEventThrottle={16}
        bounces={false}
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}>
        <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
        <ImageBackground
          source={
            isDarkMode
              ? BACKGROUND_IMAGE.bg_full_black
              : BACKGROUND_IMAGE.light_b_1
          }
          style={{flex: 1, paddingBottom: responsiveHeight(5)}}
          blurRadius={10}
          className="  pt-12 px-2">
          <Header
            title={t('screens.about_us.header_title')}
            style={{marginLeft: 10}}
            tintColor={theme.headingText}
            titleColor={theme.headingText}
            borderColor={theme.headingText}
          />
          <View className=" items-center mt-8 mb-4">
            <Image
              source={IMAGE.atm_main}
              style={{height: responsiveHeight(40), width: responsiveWidth(80)}}
              resizeMode="contain"
            />
          </View>
          <View className=" items-center ">
            <Image
              source={IMAGE.logo}
              style={{
                height: responsiveHeight(10),
                width: responsiveWidth(80),
                borderRadius: 4,
              }}
              resizeMode="contain"
              className="mb-2"
            />
          </View>
          <View className="mx-4 my-3">
            <Text
              className=" text-justify"
              style={{
                fontFamily: Fonts.Regular,
                lineHeight: responsiveFontSize(2.5),
                fontSize: responsiveFontSize(1.8),
                color: theme.subText,
              }}>
              {t('screens.about_us.description')}
            </Text>
          </View>
          <View className="items-center pt-6">
            <Text
              className=" mb-2 text-justify"
              style={{
                fontFamily: Fonts.SemiBold,
                // lineHeight: responsiveFontSize(2.5),
                fontSize: responsiveFontSize(3),
                color: theme.headingText,
              }}>
              {t('screens.about_us.our_products.title')}
            </Text>
            <Carousel
              loop
              width={responsiveWidth(100)}
              height={responsiveHeight(40)}
              style={{
                marginBottom: responsiveHeight(5),
                marginTop: responsiveHeight(5),
              }}
              autoPlay={true}
              data={productsData}
              scrollAnimationDuration={1000}
              renderItem={({item}) => (
                <View
                  style={{
                    flex: 1,
                    borderRadius: 4,
                  }}>
                  <View
                    className="w-full items-center "
                    style={{
                      height: responsiveHeight(30),
                      width: responsiveWidth(80),
                      marginLeft: responsiveWidth(10),
                    }}>
                    <Image
                      source={item.img}
                      style={{height: '100%', width: '100%', borderRadius: 4}}
                      resizeMode="contain"
                      className="mb-2"
                    />
                  </View>

                  <View className="my-2 items-center px-6">
                    <Text
                      className="text-center "
                      style={{
                        fontSize: responsiveFontSize(2),
                        fontFamily: Fonts.SemiBold,
                        color: theme.headingText,
                      }}>
                      {item.name}
                    </Text>
                    <Text
                      numberOfLines={2}
                      className="  mt-1 text-center"
                      style={{
                        fontSize: responsiveFontSize(1.6),
                        lineHeight: responsiveFontSize(2.3),
                        color: theme.subText,
                      }}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
        </ImageBackground>
      </ScrollView>
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={true}
        closeOnPressBack={true}
        height={responsiveHeight(90)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.4)',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
        }}>
        <Text>Welcome</Text>
      </RBSheet>
    </View>
  );
};

export default memo(AboutUs);
