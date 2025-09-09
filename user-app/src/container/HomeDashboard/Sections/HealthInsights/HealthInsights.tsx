import React, { useLayoutEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { hexToRgba } from 'configs/Colors';
import { BASIC_CHECK_UP_REPORT } from 'configs/Const';
import { useTheme } from 'configs/theme/ThemeProvider';
import { StackNavigation } from 'navigation';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { BasicReportType } from 'type/reports/basicReportType';
import { getUserToken } from 'utils/localStorage/asynStorage';
import { formatFullDateAndTime } from 'utils/time/formatDate';
import { ICON } from 'images/Icon';
import HealthCardLoader from 'components/LoadingShimmer/HealthCardLoader';
import FastImage from 'react-native-fast-image';
import { useTranslation } from 'react-i18next';
type Props = {};

const HealthInsights = (props: Props) => {
  const [reports, setReports] = useState<BasicReportType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const {t} = useTranslation();
  const {theme} = useTheme();
   const {navigate} = useNavigation<StackNavigation>();
  const [selected, setSelected] = useState<string | undefined>();
  const currentUserData = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );

  useLayoutEffect(() => {
    getReportData();
  }, [currentUserData?.profile_id]);

  const getReportData = async (): Promise<void> => {
    try {
      setLoading(true);
      const payload = {
        profile_id: currentUserData?.profile_id,
        date: selected,
      };

      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = response.data;
      if (!result?.status) {
        return;
      }

      if (result?.status) {
        setReports(result?.data?.report[0]);
      }
    } catch (error) {
    
      if (error.response && error.response.status) {
        // console.error('Unauthorized access ATM service:', error.response.data);
        // console.error(
        //   'Show Report message error:',
        //   error.response.data.message,
        // );
        // Handle unauthorized access error
      } else {
        // console.error('Error Show Report:', error.message);
        // Handle other errors
      }
    } finally {
      setLoading(false);
    }
  };


  if(reports?.parameters?.length === 0 || !reports?.parameters){
      return null
  }

  // console.log("Reports ",JSON.stringify(reports));

  return (
    <View className="mx-4  " style={{height:responsiveHeight(35), marginTop:responsiveHeight(1)}}>
      <View className="flex-row  justify-between items-center ">
        <View className="flex-row gap-2 items-center ">
          <CustomText
            fontWeight='semibold'
            style={{
              fontSize: responsiveFontSize(2),
              color:theme.headingText
            }}>
            {t('sections.health_insights')}
          </CustomText>
        </View>

        <Pressable   onPress={()=>navigate("ShowReport")} className='flex-row items-center gap-1'>
          <CustomText  style={{color:Colors.primary,fontSize:responsiveFontSize(1.5),lineHeight:responsiveFontSize(2)}}>
            {t('common.see_all')}
          </CustomText>
          <Ionicons name='chevron-forward-circle' color={Colors.primary} size={responsiveFontSize(2.5)}/>
        </Pressable>
      </View>
      <ScrollView
  horizontal
  contentContainerStyle={[
    { flexGrow: reports?.parameters?.length > 1 ? undefined : 1, alignItems: 'center' },
  ]}
  showsHorizontalScrollIndicator={false}
  scrollEnabled={reports?.parameters?.length > 1} // Disable scrolling if there's only one item
> 
  {
     loading ? <View className='w-full'>
      {
       <View className="flex-row gap-4 ">
  {[0, 1, 2].map((_, index) => (
      <View key={index} className='mx-2'>
        <HealthCardLoader  />
      </View>
  ))}
</View>
      }
     </View>: (
       <View
    className="flex-row items-center"
    style={{ marginTop: responsiveHeight(8) }}
  > 
  
    {reports?.parameters?.length > 0 &&
      reports?.parameters
        ?.sort((a, b) => (b.is_improvement ? 1 : 0) - (a.is_improvement ? 1 : 0))
        ?.map((item, index) => (
          <Pressable
            className={`px-2 rounded-2xl mx-3 py-3 mb-2 mt-1 justify-center items-center `}
            style={{
              maxWidth: 'auto',
              width: responsiveWidth(42),
              backgroundColor:theme.glassBackground,
              borderWidth:1,borderColor:theme.borderTransparent
            }}
            key={item.id}
          >
            <View style={{ marginTop: -responsiveHeight(6) }}>
              <View className="flex-row justify-between items-center mb-1">
                <View className="items-center gap-x-2 justify-center">
                  <View
                    className="self-center rounded-full items-center justify-center px-2 mb-4"
                    style={{
                      elevation: 2,
                      height: responsiveHeight(10),
                      width: responsiveHeight(10),
                      borderRadius: 100,
                      backgroundColor: hexToRgba(item?.color,0.9),
                      borderWidth:1,
                      borderColor:hexToRgba(item?.color,0.9)
                    }}
                  >
                    <FastImage
                    resizeMode={FastImage.resizeMode.contain}
                      source={item.icon ? { uri: item.icon } : ICON.reportIconPlaceholder}
                      style={{
                        height: responsiveWidth(12),
                        width: responsiveWidth(12),
                       
                        // tintColor: Colors.White,
                      }}
                    />
                  </View>

                  <View className="items-center w-full">
                    <CustomText
                      variant="normal"
                      fontWeight="semibold"
                      style={{
                        color: item.color,
                        fontSize: responsiveFontSize(1.4),
                      }}
                    >
                      {item.name}
                    </CustomText>
                    <CustomText
                      variant="normal"
                      style={{
                        fontSize: responsiveFontSize(2),
                        lineHeight: responsiveFontSize(3),
                        color: theme.headingText,
                      }}
                      fontWeight="bold"
                      className="mb-1 capitalize"
                    >
                      {item.value} {item.unit}
                    </CustomText>
                    <CustomText
                      variant="normal"
                      fontWeight="semibold"
                      style={{
                        color: item.color,
                        fontSize: responsiveFontSize(1.4),
                      }}
                      className="capitalize"
                    >
                      {item.inference}
                    </CustomText>
                  </View>

                  <View className="items-center justify-center mt-2 rounded-lg px-2">
                    <CustomText
                      variant="small"
                      fontWeight="semibold"
                      style={{
                        color: theme.subText,
                        fontSize: responsiveFontSize(1),
                      }}
                    >
                      {formatFullDateAndTime(reports.timeStamp)}
                    </CustomText>
                  </View>
                </View>
              </View>
            </View>
          </Pressable>
        ))}
  </View>
     )
    }
</ScrollView>
    </View>
  );
};

export default HealthInsights;


