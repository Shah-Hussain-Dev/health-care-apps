import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Colors} from 'configs';
import {CustomText} from 'components/Text/CustomText';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {formatFullDateAndTime} from 'utils/time/formatDate';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from 'navigation';
import CircularProgress from 'react-native-circular-progress-indicator';
import {BasicReportType} from 'type/reports/basicReportType';
import {useTheme} from 'configs/theme/ThemeProvider';
import LottieView from 'lottie-react-native';
import {LOTTIE} from 'assets/lottifies';
import {useTranslation} from 'react-i18next';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Badge from 'components/Badge/Badge';
import {hexToRgba} from 'configs/Colors';
type Props = {
  healthScore: number;
  reports: BasicReportType | undefined;
};

const HealthScoreCard = ({healthScore, reports}: Props) => {
  const {navigate} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const {theme, isDarkMode} = useTheme();
  function getHealthColor(healthScore: number): string {
    if (healthScore >= 80) {
      return Colors.Malachite;
    } else if (healthScore >= 70) {
      return Colors.primary;
    } else if (healthScore >= 40) {
      return Colors.Orange;
    } else {
      return Colors.Red;
    }
  }
  function getHealthLabel(healthScore: number): string {
    if (healthScore >= 90) {
      return 'Excellent';
    } else if (healthScore >= 75) {
      return 'Good';
    } else if (healthScore >= 50) {
      return 'Fair';
    } else {
      return 'Poor';
    }
  }
  return (
    <View>
      <Pressable
        className=""
        style={{
          marginHorizontal: 20,
          borderRadius: 10,
          overflow: 'hidden',
          marginTop: 10,
          marginBottom: 5,
        }}>
        <View
          style={{
            backgroundColor: theme.glassBackground,
            borderWidth: 1,
            borderColor: theme.borderTransparent,
          }}
          className={`px-4 flex-row items-center py-6   justify-between   rounded-2xl`}>
          <View className="flex-1  mr-4  ">
            <CustomText
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(2),
                color: theme.headingText,
              }}
              className="ml-1  ">
              {t('health_score_card.health_score')}
            </CustomText>
            <CustomText
              style={{
                fontSize: responsiveFontSize(1.3),
                color: theme.subText,
              }}
              variant="normal"
              className="ml-1 my-1">
              {t('health_score_card.health_score_description')}
            </CustomText>

            <View
              className="  mt-1 "
              style={{
                paddingVertical: responsiveHeight(0.4),
                paddingHorizontal: 10,
                flexDirection: 'row',
                alignItems: 'center',
                // justifyContent:'center',
                borderRadius: 200,
                marginTop: 5,
                borderWidth: 1,
                // gap:2,
                borderColor: Colors.primary,
                backgroundColor: hexToRgba(Colors.primary, 0.1),
                width: responsiveWidth(30),
              }}>
              <CustomText
                onPress={() => navigate('ShowReport')}
                style={{
                  fontSize: responsiveFontSize(1.5),
                  lineHeight: responsiveFontSize(2),
                  color: Colors.primary,
                }}
                variant="normal"
                // fontWeight="semibold"
                className="ml-1  ">
                {t('health_score_card.view_details')}
              </CustomText>
              <Ionicons size={15} name="arrow-forward" color={Colors.primary} />
            </View>

            {/* <Pressable style={{borderColor:Colors.BlueCrayola,borderWidth:1,borderRadius:50,padding:5,paddingHorizontal:15,marginTop:10}} className="items-center justify-center flex-row gap-x-2">
            <CustomText
              onPress={() => navigate("HealthSummary")}
              style={{
                fontSize: responsiveFontSize(1.8),
                color: Colors.BlueCrayola,
                // textDecorationLine: 'underline',
              }}
              variant="normal"
              fontWeight="semibold"
              className="ml-1 ">
             Summaries Report
            </CustomText>
            <LottieView source={LOTTIE.ai_loader_mini} autoPlay loop style={{ height: responsiveHeight(4),width:responsiveHeight(4), }} />
            </Pressable> */}
            <View className="flex-row items-center gap-x-1"></View>
          </View>
          <View className="justify-center items-center  rounded-lg ">
            <CircularProgress
              value={healthScore}
              radius={44}
              progressValueColor={getHealthColor(healthScore)}
              duration={1200}
              activeStrokeWidth={10}
              inActiveStrokeOpacity={0.5}
              activeStrokeColor={getHealthColor(healthScore)} // Set activeStrokeColor using getValueColor
              // title={t('health_score_card.score')}
              title={getHealthLabel(healthScore)}
              titleColor={getHealthColor(healthScore)}
              titleStyle={{
                fontWeight: 'bold',
                fontSize: responsiveFontSize(1.4),
              }}
            />
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                color: Colors.Malachite,
                fontSize: responsiveFontSize(1.1),
              }}
              className="mt-2">
              {formatFullDateAndTime(reports?.timeStamp)}
            </CustomText>
          </View>
        </View>
      </Pressable>
    </View>
  );
};

export default HealthScoreCard;
