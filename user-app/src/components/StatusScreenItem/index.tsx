import React, {memo, useEffect} from 'react';
import {View, StyleSheet, Image, ImageBackground} from 'react-native';
import Text from 'elements/Text';
import Theme from 'style/Theme';
import {IMAGE} from 'images/Image';
import {Colors, Routes} from 'configs';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {useNavigation, useRoute} from '@react-navigation/native';
import Container from 'elements/Layout/Container';
import LottieView from 'lottie-react-native';
import {LOTTIE} from 'assets/lottifies';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import { StackNavigation } from 'navigation';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { useTheme } from 'configs/theme/ThemeProvider';
import { CustomText } from 'components/Text/CustomText';
interface StatusScreenItemProps {
  img: string;
  status: string;
  detail1?: string;
  detail2?: string;
  children?: any;
}

const StatusScreenItem = memo(
  ({img, status, detail1, detail2, children}: StatusScreenItemProps) => {
    const {navigate} = useNavigation<StackNavigation>();
    const {theme,isDarkMode} =useTheme();
    const route = useRoute();
    useEffect(() => {
      setTimeout(() => {
        navigate('AllConsultations');
      }, 3000);
    }, []);
    const onDashBoard = () => {
      navigate('Home');
    };
    return (
      <ImageBackground
      source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}
      style={{ flex: 1, paddingBottom: responsiveHeight(5),paddingTop:responsiveHeight(10) }}
      blurRadius={10}
      className="px-4 b-4 " >
      <View style={styles.container}>
        <View
          style={{
            height: responsiveHeight(30),
            width: responsiveHeight(30),
            marginTop: responsiveHeight(9),
          }}>
          <LottieView
            source={LOTTIE.success_appointment}
            autoPlay
            loop
            style={{width: '100%',height:'100%'}}
          />
        </View>
        <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(2),color:Colors.Malachite}}  >
          {status}
        </CustomText>
      
        <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.8),color:theme.subText}}  >
          {detail1}
        </CustomText>
        <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.8),color:theme.subText}}  >
          {detail2}
        </CustomText>
       
        <>
          {children}
          <ButtonLinear
            white
           colors={[Colors.primary,Colors.BlueCrayola]}
            style={styles.button}
            title="Home"
            onPress={onDashBoard}
          />
        </>
      </View>
      </ImageBackground>
    );
  },
);

export default StatusScreenItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: responsiveHeight(4),
    gap:10
  },
  button: {
    width: 240,
    borderRadius:50,
    marginTop: responsiveHeight(2),
  },
});
