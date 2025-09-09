import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';

import React from 'react';
import {CustomText} from 'components/Text/CustomText';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenWidth,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Carousel from 'react-native-snap-carousel';
import {Colors} from 'configs';
import {useTheme} from 'configs/theme/ThemeProvider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useAllReportsQuery, useLatestHealthReportQuery} from 'services/reportApi';
import {currentUserType} from 'type/usersTypes';
import {TouchableOpacity} from 'react-native';
import {ICON} from 'images/Icon';
import {FlatList} from 'react-native-gesture-handler';
import moment from 'moment';
import {formatFullDateAndTime} from 'utils/time/formatDate';
import {useNavigation} from '@react-navigation/native';
import {ReportTypes} from 'container/MyRecord/MyRecord/AllReports';
import {StackNavigation} from 'navigation';
import {Dimensions} from 'react-native';
import ShimmerLoader from 'components/LoadingShimmer/ShimmerLoader';
import ListLoader from 'components/LoadingShimmer/ListLoader';
import { LatestReportTypes } from 'type/reports/basicReportType';
import { useTranslation } from 'react-i18next';
import { hexToRgba } from 'configs/Colors';
type Props = {
  data: currentUserType | undefined;
};
const SLIDER_WIDTH = responsiveScreenWidth(100);
const ITEM_WIDTH = SLIDER_WIDTH * 0.9;

const data = [
  {title: 'Slide 1', id: '1'},
  {title: 'Slide 2', id: '2'},
  {title: 'Slide 3', id: '3'},
];
const LatestHealthReport = (props: Props) => {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {
    data: reports,
    isLoading,
    refetch,
  } = useLatestHealthReportQuery();
  // console.log("reports",JSON.stringify(reports))
  // console.log("item.icon",item.icon)
  const renderItem = ({item}: any) => (
    <TouchableOpacity
      onPress={() => null}
      style={[styles.card, {backgroundColor: theme.glassBackground,}]}>
      <View style={styles.iconContainer}>
        <FastImage
          source={item.icon ? {uri: item.icon} : ICON.noImage}
          style={styles.reportIcon}
        />
      </View>
      <View style={styles.cardContent} className=" flex-1">
        <CustomText
          style={{color: theme.headingText, fontSize: responsiveFontSize(1.8)}}
          fontWeight="semibold">
          {item?.report_type}
        </CustomText>
        <CustomText style={[styles.subHeading,{color:theme.subText,}]}>
          {formatFullDateAndTime(item?.created_at)}
        </CustomText>
        <Pressable
          className=""
          style={{
            backgroundColor: Colors.Malachite,
            paddingVertical: responsiveHeight(0.4),
            paddingHorizontal: 15,
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 200,
            marginTop: 5,
          }}
          onPress={() => {
            if (item?.s3_pdf) {
              navigate('ViewReport', {
                pdf: item.s3_pdf,
                title: formatFullDateAndTime(item?.created_at),
                name: item?.report_type,
              });
            }
          }}>
          <CustomText
            style={{
              color: Colors.White,
              fontSize: responsiveFontSize(1.5),
            }}>
            View Report
          </CustomText>
          <Ionicons name="arrow-forward" size={15} color={Colors.White} />
        </Pressable>
      </View>
    </TouchableOpacity>
  );
  
  const normalizeData = (data: any) => {
    if (data.result && !Array.isArray(data.result)) {
      // Convert object to array
      data.result = Object.keys(data.result).map(key => data.result[key]);
    }
    return data;
  };
  const showReport = (data: ReportTypes) => {
    const normalizedData = normalizeData(data);
    navigate('ParameterWiseReport', {data: normalizedData});
  };
  // Sort reports by the latest report date (descending)
  // const sortedReports = reports?.slice()?.sort((a: ReportTypes, b: ReportTypes) => {
  //   const dateA = a?.result?.[0]?.date ? new Date(a.result[0].date).getTime() : 0;
  //   const dateB = b?.result?.[0]?.date ? new Date(b.result[0].date).getTime() : 0;
  //   return dateB - dateA;
  // });

  // console.log('reports', reports);
  if(!isLoading &&  reports?.length ===0){
    return
  }

  return (
    <>
    {
      !isLoading &&  reports?.length !==0 ? (
  <View
      className=""
      style={{
        marginTop: responsiveHeight(2),
        // marginBottom: responsiveHeight(1.2),
      }}>
      <View className="flex-row  justify-between items-center ">
        <View className="flex-row gap-2 items-center  px-4">
          <CustomText
            fontWeight="semibold"
            style={{
              fontSize: responsiveFontSize(2),
              color: theme.headingText,
            }}>
            {t('sections.latest_records')}
          </CustomText>
        </View>

        <Pressable
          onPress={() => navigate('AllReports')}
          className="flex-row items-center gap-1 px-4 ">
          <CustomText
            style={{
              color: Colors.primary,
              fontSize: responsiveFontSize(1.5),
              lineHeight: responsiveFontSize(2),
            }}>
            {t('common.see_all')}
          </CustomText>
          <Ionicons
            name="chevron-forward-circle"
            color={Colors.primary}
            size={responsiveFontSize(2.5)}
          />
        </Pressable>
      </View>

      <View className="px-4 mt-4">
        <ScrollView>
          {
            isLoading ? (
           <View className="">
            <ListLoader imageStyle={{borderRadius:100}} item={6} />
          </View>
            ):(
              reports?.length > 0 &&
            reports?.map((item: LatestReportTypes, index: number) => (
              
              <TouchableOpacity
                key={index}
                onPress={() => {
                  if (item?.s3_pdf) {
                    navigate('ViewReport', {
                      pdf: item.s3_pdf,
                      title: formatFullDateAndTime(item?.created_at),
                      name: item?.report_type,
                    });
                  }
                }}
                style={[styles.card, {backgroundColor: theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}]}>
                <View style={styles.iconContainer}>
                  <Image
                    source={item.icon ? {uri: item.icon} : ICON.noImage}
                    style={styles.reportIcon}
                  />
                </View>
                <View style={styles.cardContent} className=" flex-1">
                  <CustomText
                    style={{
                      color: theme.headingText,
                      fontSize: responsiveFontSize(1.8),
                    }}
                    fontWeight="semibold">
                    {item?.report_type}
                  </CustomText>
                  <CustomText style={[styles.subHeading,{color:theme.subText,}]}>
                    {formatFullDateAndTime(item?.created_at)}
                  </CustomText>
                  <Pressable
                    className=""
                    style={{
                      backgroundColor: hexToRgba(Colors.Malachite, 0.1),
                      paddingVertical: responsiveHeight(0.4),
                      paddingHorizontal: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent:'center',
                      borderRadius: 200,
                      marginTop: 5,
                      borderWidth:1,
                      // gap:2,
                      borderColor:Colors.Malachite
                    }}
                    onPress={() => {
                      navigate('ViewReport', {
                        pdf: item?.s3_pdf,
                        title: formatFullDateAndTime(item?.date),
                        name: item?.report_type,
                      });
                    }}>
                    <CustomText
                      style={{
                        color: Colors.Malachite,
                        fontSize: responsiveFontSize(1.5),
                        lineHeight:responsiveFontSize(2),
                        textAlign:'center'
                      }}>
                      View Report
                    </CustomText>
                    <Ionicons
                      name="arrow-forward-outline"
                      size={15}
                      color={Colors.Malachite}
                    />
                  </Pressable>
                </View>
              </TouchableOpacity>
            ))
            )
          }
        </ScrollView>
      </View>
    </View>
      ): null
    }
  
    </>
  );
};

export default LatestHealthReport;

const styles = StyleSheet.create({
  container: {},
  flatListContainer: {
    width: '100%',
    flex: 1,
  },
  card: {
    // width: '100%',
    borderRadius: 10,
    flexDirection: 'row',
    // justifyContent: 'space-betw',
    alignItems: 'center',
    gap: 10,
    alignSelf: 'center',
    // padding: 15,
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(4),
    // marginTop: 10,
    marginBottom:responsiveHeight(2),
    rowGap: 10,
  },
  reportIcon: {
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    resizeMode: 'contain',
  },
  columnWrapper: {
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  contentContainer: {
    gap: 10,
  },
  iconContainer: {
    borderRadius: 100,
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    width: '100%',
  },
  contentLabel: {
    fontSize: responsiveFontSize(1.7),
  },
  item: {
    backgroundColor: '#5dade2',
    borderRadius: 10,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 24,
  },
  subHeading: {
    fontSize: responsiveFontSize(1.4),
    // color: Colors.Gray,
  },
  nearestCentersContainer: {
    marginTop: 20,
  },
});


