import React, {memo, useCallback} from 'react';
import {View, StyleSheet, Image, Linking} from 'react-native';
import Text from 'elements/Text';
import {Colors} from 'configs';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {IMAGE} from 'images/Image';
import Layout from 'elements/Layout/Layout';
import LottieView from 'lottie-react-native';
import { LOTTIE } from 'assets/lottifies';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
interface ModalDisconnectProps {
  name:string
}
import { NativeModules } from "react-native";
import { CustomText } from 'components/Text/CustomText';
import { useTheme } from 'configs/theme/ThemeProvider';

const NoInternet = ()=>{
  const {theme}= useTheme();
  return (
    <View className=' items-center'>
       <CustomText style={{color:Colors.Red, fontSize:responsiveFontSize(2.5),textAlign:'center'}}>
          Connection Lost.
        </CustomText>
        <CustomText style={{color:theme.headingText, fontSize:responsiveFontSize(2),textAlign:'center',marginTop:20}}  >
          There seem to be a problem with your connection.
        </CustomText>
       <View style={{justifyContent:'center',alignItems:'center'}}>
       <LottieView
          source={LOTTIE.notConnected}
          autoPlay
          loop
          style={{width:responsiveWidth(40),height:responsiveHeight(20),}}
        />
       </View>
    </View>
  )
}
const AppUpdate = ()=>{
  const {theme} = useTheme();
  const updateApp = ()=>{
    Linking.openURL("market://details?id=user.yolohealth.in");
  }
  return (
    <View>
       <View style={{justifyContent:'center',alignItems:'center'}} className='mb-6'>
       <LottieView
          source={LOTTIE.rocket}
          autoPlay
          loop
          style={{width:responsiveWidth(70),height:responsiveHeight(20),position:'absolute',top:responsiveHeight(-12)}}
        />
       </View>
      <View className='mt-8'>
      <CustomText variant='heading' fontWeight='semibold' style={{textAlign:'center',marginTop:responsiveHeight(5),color:Colors.Malachite}} >
      App Update Available!
      </CustomText>
       <CustomText variant='small'  fontWeight='regular'  style={{textAlign:'center',marginTop:20,fontSize:responsiveFontSize(1.6),color:theme.headingText}}>
        We have added new features and fix some bugs to make your experience seamless.
       </CustomText>

        <View className='mt-6'>
        <ButtonLinear
        colors={[Colors.Malachite,Colors.BlueCrayola]}
        onPress={updateApp}
        white
        title='Update Now'
        style={{height:responsiveHeight(7)}}
       />
        </View>
      </View>
    </View>
  )
}

const ModalDisconnect = memo(({name}: ModalDisconnectProps) => {
  const onPress = useCallback(() => {NativeModules.DevSettings.reload();}, []);
  const {theme,isDarkMode} = useTheme()
  return (
    <View style={styles.container} className={'bg-black/90'}>
      <Layout
        style={{
          borderRadius: 16,
          paddingHorizontal: 24,
          paddingVertical: 32,
          backgroundColor:theme.background
        }}>
          {name ==="no-internet" ?  <NoInternet/> : <AppUpdate/> }
      
        {/* <ButtonLinear white 
          title={'Refresh'}
          // onPress={onPress}
          style={{width: '100%', }}
        /> */}
      </Layout>
    </View>
  );
});

export default ModalDisconnect;

const styles = StyleSheet.create({
  container: {
    // backgroundColor:Colors.White,
    ...StyleSheet.absoluteFillObject,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
});
