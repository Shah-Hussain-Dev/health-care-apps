import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { LOTTIE } from 'assets/lottifies';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import Header from 'components/Header/Header';
import { CustomText } from 'components/Text/CustomText';
import { BorderRadius, Colors } from 'configs';
import { useTheme } from 'configs/theme/ThemeProvider';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import LottieView from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowLeftIcon } from 'react-native-heroicons/solid';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { getStatusBarHeightForAll } from 'style/Theme';

export interface LungTypes {
    score:       string;
    status:      string;
    description: string;
    patient_id:  number;
    updated_at:  Date;
    created_at:  Date;
    id:          number;
}


type Params = {
  result: number;
  data:LungTypes
};

type Props = {};

const LungTestResult = (props: Props) => {
  const { params } = useRoute<RouteProp<{ params: Params }, 'params'>>();
  const {goBack, setOptions,} = useNavigation();
  const [result, setResult] = useState<string>('');
  const {isDarkMode,theme} = useTheme();

  useEffect(() => {
    if (params?.result <= 5) {
      setResult('Need Care');
    } else if (params?.result > 5 && params?.result <= 10) {
      setResult('Normal Lungs');
    } else if (params?.result > 10 && params?.result <= 15) {
      setResult('Strong Lungs');
    } else if (params?.result > 15 && params?.result <= 20) {
      setResult('Super Lungs');
    }
  }, []);

  const renderRulerTicks = () => {
    const ticks = [];
    for (let i = 0; i <= 20; i += 1) {
      const isHighlight = [0, 5, 10, 15, 20].includes(i);
      ticks.push(
        <View key={i} style={[styles.tick]}>
          <View className="h-4 w-[2px] bg-emerald-400 absolute top-1" />
          {isHighlight && (
            <View className="items-center justify-center  h-8 w-8">
              <CustomText style={[styles.highlightText,{color:theme.headingText}]}>{i}</CustomText>
            </View>
          )}
        </View>,
      );
    }
    return ticks;
  };

  // Determine style, emoji, and color based on result
  let statusColor = '#22c55e'; // emerald-500
  let borderColor = '#22c55e';
  let emoji = '💪';
  let statusText = params?.data?.status || result;
  if (params?.result <= 5) {
    statusColor = '#ef4444'; // red-500
    borderColor = '#ef4444';
    emoji = '😟';
    statusText = 'Need Care';
  } else if (params?.result > 5 && params?.result <= 10) {
    statusColor = '#eab308'; // yellow-500
    borderColor = '#eab308';
    emoji = '😐';
    statusText = 'Normal Lungs';
  } else if (params?.result > 10 && params?.result <= 15) {
    statusColor = '#3b82f6'; // blue-500
    borderColor = '#3b82f6';
    emoji = '😃';
    statusText = 'Strong Lungs';
  } else if (params?.result > 15 && params?.result <= 20) {
    statusColor = '#22c55e'; // emerald-500
    borderColor = '#22c55e';
    emoji = '🌟';
    statusText = 'Super Lungs';
  }

  return (
    <ImageBackground
      source={theme.bg_img}
      style={{
        flex: 1,
        // paddingBottom: responsiveHeight(1),
        paddingTop:responsiveHeight(6),
      }}
      blurRadius={10}
      className="px-4">
       <Header tintColor={theme.headingText} borderColor={theme.headingText} titleColor={theme.headingText} title='Lung Test Report' />
        
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
     <ScrollView showsVerticalScrollIndicator={false} >
       <View style={styles.container}>
        <View style={styles.reportContainer}>
          <View
            className={`items-center pt-6 pb-6 px-6 `}
            style={styles.grayContainer}>
            <View className=" items-center justify-center">
              <View className="  h-16 w-16 rounded-full  items-center justify-center" style={{backgroundColor:Colors.Malachite,borderWidth: 3, borderColor: theme.glassBackground}}>
                <Text
                  className=" font-extrabold"
                  style={{fontSize: responsiveFontSize(4),color:theme.background}}>
                  {params?.data?.score}
                </Text>
              </View>
              <Text
                className="py-2 mb-3 uppercase text-center"
                style={{fontSize: responsiveFontSize(3),color:theme.headingText}}>
                Spins
              </Text>
            </View>
            <View className="w-full ">
              <View
                
                style={{
                  borderWidth: 3,
                  padding: 2,
                  borderColor: Colors.Malachite,
                  width: responsiveWidth(80),
                }}>
                <View
                  className=" h-5  "
                  style={{backgroundColor:Colors.Malachite,width: `${(params?.result / 20) * 100}%`}}
                />
              </View>
              <View style={styles.ruler} className="">
                {renderRulerTicks()}
              </View>
            </View>
            <View>
              <LottieView
                source={LOTTIE.lungs}
                autoPlay
                loop
                style={{
                  // marginTop: ,
                  width: responsiveWidth(60),
                  height: responsiveHeight(30),
                }}
              />
            </View>
             <Text
                style={{
                  fontSize: responsiveFontSize(1.8),
                  lineHeight: responsiveFontSize(3),
                  color: theme.subText,
                }}
                className="text-center  mb-3">
                {params?.data?.description}
                
              </Text>
            <View
              className="py-2 rounded-lg px-4 justify-center items-center"
              style={{
                borderWidth: 2,
                borderColor: borderColor,
                padding: 2,
                width: responsiveWidth(80),
                backgroundColor: statusColor + '22', // subtle background
              }}
            >
              <Text
                style={{
                  fontSize: responsiveFontSize(2.5),
                  lineHeight: responsiveFontSize(3),
                  color: borderColor,
                  fontWeight: 'bold',
                }}
                className="text-center"
              >
                {emoji} {statusText}
              </Text>
            </View>
          </View>
        </View>
        
       
      </View>
     
     </ScrollView>
       {/* <ButtonLinear
            onPress={() => goBack()}
            white
            title="Try Again"
             colors={[Colors.primary,Colors.BlueCrayola]}
            style={styles.button}
          /> */}
    </ImageBackground>
  );
};

export default LungTestResult;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: responsiveHeight(2.5),
    // paddingBottom: responsiveHeight(5),
    alignItems: 'center',
 
  },
  ruler: {
    flexDirection: 'row',
    // height: 50,

    width: responsiveWidth(80),
  },
  reportContainer: {
    // borderWidth: 1,
    // borderColor: Colors.Platinum,
    // elevation: 10,
    borderRadius: 10,
  },
  titleContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  grayContainer: {
    borderRadius: 10,
  },
  reportTitle: {
    fontSize: responsiveFontSize(2.5),
    // color: Colors.White,
    // fontWeight: '900',
  },
  tick: {
    flex: 1,
    height: 40,

    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  highlightTick: {
    height: 40,
  },
  highlightText: {
    fontWeight: 'bold',
    // color: Colors.White,
    fontSize: responsiveFontSize(1.8),
    textAlign: 'center',
    width: '100%',
    marginTop: 15,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: BorderRadius.button,
    // marginTop:20,
    position:'absolute',
    bottom:10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    width: responsiveWidth(92),
    height:responsiveHeight(7)
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
