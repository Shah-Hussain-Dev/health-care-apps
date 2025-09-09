import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {useTheme} from 'configs/theme/ThemeProvider';
import {IMAGE} from 'images/Image';
import {productsData} from 'configs/Data';
import Fonts from 'configs/Fonts';
import Carousel from 'react-native-reanimated-carousel';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FlatList} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import {hexToRgba} from 'configs/Colors';

type Props = {};

const ProductModal = (props: Props) => {
  const {theme, isDarkMode} = useTheme();
  const [selectedProduct, setSelectedProduct] = useState<{
    id: number;
    name: string;
    description: string;
    link: string;
    img: string;
  }>(productsData[0]);

  return (
    <View className="w h-screen">
      <View
        className=" items-center   "
        style={{height: responsiveHeight(63),}}>
        <Text
          className=" mb-2 text-justify"
          style={{
            fontFamily: Fonts.SemiBold,
            fontSize: responsiveFontSize(2.5),
            color: theme.headingText,
          }}>
          Our Products
        </Text>
        {selectedProduct && (
          <View
            className="w-full items-center "
            style={{
              height: responsiveHeight(35),
              width: responsiveWidth(80),
              marginLeft: responsiveWidth(10),
            }}>
            <Image
              source={selectedProduct?.img}
              style={{height: '100%', width: '100%', borderRadius: 4}}
              resizeMode="contain"
              className="mb-2"
            />
                {/* <TouchableOpacity style={styles.viewBtn}>
                  <CustomText style={styles.viewText}>Tap to see in 360°</CustomText>
                </TouchableOpacity> */}
            <View className="mt-4 items-center px-6">
              <Text
                className="text-center "
                style={{
                  fontSize: responsiveFontSize(2),
                  fontFamily: Fonts.SemiBold,
                  color: theme.headingText,
                }}>
                {selectedProduct.name}
              </Text>
              <Text
                //   numberOfLines={2}
                className="  mt-1 text-center"
                style={{
                  fontSize: responsiveFontSize(1.6),
                  lineHeight: responsiveFontSize(2.3),
                  color: theme.subText,
                }}>
                {selectedProduct.description}
              </Text>
            </View>
          </View>
        )}
        
      </View>
      <View
          style={{height: 1,marginBottom:10}}
          className={`${isDarkMode ? 'bg-black/30' : 'bg-slate-200'}`}
        />
      <View className="items-center flex-1 mt-1 justify-center">
      
        <Carousel
          loop
          width={responsiveWidth(100)}
          // height={responsiveHeight(4)}
          autoPlay={true}
          data={productsData}
          scrollAnimationDuration={1000}
          renderItem={({item}) => (
            <Pressable
              onPress={() => setSelectedProduct(item)}
              style={{
                borderRadius: 4,
                // marginTop: responsiveHeight(2),
                alignItems: 'center',
                justifyContent: 'center',
                marginHorizontal: responsiveWidth(2),
                padding:10,
                // marginVertical:responsiveHeight(2)
              }}>
              <View
                className="w-full items-center gap-y-2 "
                style={{
                  height: responsiveHeight(18),
                  // marginTop: responsiveHeight(5),
                  backgroundColor:
                    selectedProduct?.id === item.id
                      ? hexToRgba(Colors.primary, 0.1)
                      : 'transparent',
                  width: responsiveWidth(50),
                  borderRadius: responsiveHeight(2),
                  padding: 10,
                  marginLeft: responsiveWidth(10),
                }}>
                <Image
                  source={item.img}
                  style={{height: '100%', width: '100%', borderRadius: 4}}
                  resizeMode="contain"
                  // className="mb-2"
                />
                <Text
                  className="text-center "
                  style={{
                    fontSize: responsiveFontSize(1.5),
                    fontFamily: Fonts.SemiBold,
                    color: theme.headingText,
                  }}>
                  {item.name}
                </Text>
                <TouchableOpacity style={styles.viewBtn} onPress={() => setSelectedProduct(item)}>
                  <CustomText style={styles.viewText}>See More...</CustomText>
                </TouchableOpacity>
              </View>
            </Pressable>
          )}
        />
      </View>
    </View>
  );
};

export default ProductModal;

const styles = StyleSheet.create({
  viewBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(0.5),
    borderRadius: responsiveHeight(10),
  },
  viewText: {
    color: Colors.primary,
    fontSize: responsiveFontSize(1.5),
    lineHeight: responsiveFontSize(2.2),
  },
});
