import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {Colors, Routes} from 'configs';
import Fonts from 'configs/Fonts';
import {ICON} from 'images/Icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {StackNavigation} from 'navigation';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {useQuery} from '@tanstack/react-query';
import {formatDateShort} from 'utils/time/formatDate';
import {CustomText} from 'components/Text/CustomText';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import LottieView from 'lottie-react-native';
import {LOTTIE} from 'assets/lottifies';

const getLungTests = async () => {
  try {
    const res = await apiCallWithHeader('get-lung-test', 'GET');
    if (res?.status) return res.data;
    else {
      console.error('Failed to fetch lung tests');
      return [];
    }
  } catch (error) {
    console.error('Error fetching lung tests:', error);
    return [];
  }
};

// Map score to lung status
const getLungStatus = (score: number | string | null) => {
  const result = typeof score === 'string' ? parseInt(score) : score;
  if (result === null || isNaN(result)) return 'N/A';
  if (result <= 5) return 'Need Care';
  else if (result > 5 && result <= 10) return 'Normal Lungs';
  else if (result > 10 && result <= 15) return 'Strong Lungs';
  else if (result > 15 && result <= 20) return 'Super Lungs';
  else return 'N/A';
};

const LungTestSection = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const {
    data: lungTests,
    isLoading: isLungTestsLoading,
    refetch,
  } = useQuery({
    queryKey: ['lungTests'],
    queryFn: getLungTests,
    enabled: true,
  });

  useFocusEffect(
    React.useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const latestTest = lungTests?.[0] ?? null;
  const latestScore = latestTest?.score ?? null;
  const latestStatus = getLungStatus(latestScore);
  const latestDescription = latestTest?.description ?? '';
  const latestDate = latestTest?.created_at
    ? formatDateShort(latestTest.created_at)
    : '';

  return (
    <LinearGradient
      colors={['#007BFF', '#00BFFF']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      useAngle={true}
      angle={86.3}
      className="bg-blue-100 self-center"
      style={{
        borderRadius: 10,
        width: responsiveWidth(95),
        minHeight: responsiveHeight(25),
        shadowColor: 'rgba(0, 0, 0, 0.6)',
        shadowOffset: {width: 0, height: 13},
        shadowOpacity: 0.55,
        shadowRadius: 14.86,
        elevation: 18,
        marginTop: responsiveHeight(1.5),
      }}>
      {/* Header */}
      <View
        className="py-2 pl-3 pr-3 flex-row justify-between items-center "
        style={{borderTopRightRadius: 10, borderTopLeftRadius: 10}}>
        <Text
          className="text-lg text-white"
          style={{
            fontFamily: Fonts.SemiBold,
            fontSize: responsiveFontSize(2),
          }}>
          {t('sections.test_your_lungs')}
        </Text>
        <Text
            style={{
              fontSize: responsiveFontSize(1.3),
              fontFamily: Fonts.Regular,
              color: Colors.White,
              // marginTop: 4,
            }}>
            {t('sections.lung_text')}
          </Text>
      </View>
      {/* Icon + Button */}
      <View className="flex-1 flex-row items-center  pb-2">
        <View className="items-center ">
          {/* <FastImage
          source={ICON.lungTest}
          style={{
            height: responsiveHeight(15),
            width: responsiveWidth(25),
          }}
          resizeMode={FastImage.resizeMode.contain}
        /> */}
          <View
            style={{
              height: responsiveHeight(15),
              width: responsiveWidth(30),
            }}>
            <LottieView
              source={LOTTIE.lungs}
              autoPlay
              loop
              style={{
                height: '100%',
                width: '100%',

                // marginBottom: 20,
              }}
            />
          </View>
          
        </View>
        <View className="items-center gap-y-1 ">
          <Text
            className="text-white mt-1"
            style={{
              fontFamily: Fonts.Regular,
              fontSize: responsiveFontSize(1.5),
              textAlign: 'center',
              width: responsiveWidth(55),
            }}>
            {t('sections.lung_description')}
          </Text>
          <TouchableOpacity
            className="bg-white/30 py-2 px-4 justify-center w-auto  items-center rounded-full shadow-2xl"
            onPress={() => navigate('LungTest')}
            style={{width: responsiveWidth(50)}}>
            <Text
              style={{
                fontSize: responsiveFontSize(1.8),
                fontFamily: Fonts.SemiBold,
                color: Colors.White,
                textAlign: 'center',
                lineHeight: responsiveFontSize(2.5),
              }}>
              {t('sections.start_test')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer Details */}
      {latestTest ? (
        <View className="flex-1 flex-col bg-white/20 rounded-b-xl px-4  pt-2">
          {isLungTestsLoading ? (
            <CustomText
              style={{color: Colors.White, fontSize: responsiveFontSize(1.5)}}>
              Loading...
            </CustomText>
          ) : latestTest ? (
            <>
              <View className="flex-row justify-between items-center mb-2">
                <CustomText
                  style={{
                    color: Colors.White,
                    fontSize: responsiveFontSize(1.5),
                  }}>
                  {t('sections.last_score')} : {latestScore} ({latestStatus})
                </CustomText>
                <CustomText
                  style={{
                    color: Colors.White,
                    fontSize: responsiveFontSize(1.5),
                  }}>
                  {latestDate}
                </CustomText>
              </View>

              {/* {latestDescription && (
              <CustomText
                numberOfLines={2}
                style={{
                  color: Colors.White,
                  fontSize: responsiveFontSize(1.4),
                  textAlign:"center",
                }}
              >
                {latestDescription}
              </CustomText>
            )} */}

              {/* <CustomText style={{ color: Colors.White, fontSize: responsiveFontSize(1.5) }}>
              Next test: Recommended in 7 days
            </CustomText> */}
            </>
          ) : null}
        </View>
      ) : null}
    </LinearGradient>
  );
};

export default LungTestSection;
