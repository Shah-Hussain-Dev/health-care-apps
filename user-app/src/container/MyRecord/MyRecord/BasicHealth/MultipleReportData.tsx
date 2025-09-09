import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import React, { useEffect, useRef, useState } from 'react';
import Entypo from "react-native-vector-icons/Entypo"
import {
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  RefreshControl
} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { ScrollView } from 'react-native-gesture-handler';
import RBSheet from 'react-native-raw-bottom-sheet';
import ICON from 'react-native-vector-icons/AntDesign';

import axios from 'axios';
import Loader from 'components/Loader/Loader';
import MiniLoader from 'components/Loader/MiniLoader';
import { CustomText } from 'components/Text/CustomText';
import { DarkGradient, hexToRgba } from 'configs/Colors';
import {
  BASIC_CHECK_UP_REPORT,
  PARAMETER_RANGES,
  PARAMETER_RECOMMENDATIONS,
} from 'configs/Const';
import { useTheme } from 'configs/theme/ThemeProvider';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import { IMAGE } from 'images/Image';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import moment from 'moment';
import { StackNavigation } from 'navigation';
import { StatusBar } from 'react-native';
import { CalendarDaysIcon } from 'react-native-heroicons/solid';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { BasicReportType, Parameter } from 'type/reports/basicReportType';
import { getUserToken } from 'utils/localStorage/asynStorage';
import scale from 'utils/scale';
import ChartComponent from './ChartComponent';
type Props = {
  data: any;
};

type RecTypes = {
  label: string;
  title: string;
  description: string;
  image: string;
};
const tabs = [
  {id:1, period: 'All', month: 6.5},
  {id: 2, period: '1 Month', month: 1},
  {id: 3, period: '3 Month', month: 3},
  {id: 4, period: '6 Month', month: 6},
];
const MultipleReportData: React.FC = () => {
  const [reports, setReports] = useState<BasicReportType>();
  const [ranges, setRanges] = useState();
  const [startCalDate, setStartCalDate] = useState<string>('YYYY-MM-DD');
  const [endCalDate, setEndCalDate] = useState<string>('YYYY-MM-DD');
  const [resultData, setResultData] = useState<number | undefined>();
  const {navigate} = useNavigation<StackNavigation>();
  const { theme,isDarkMode} = useTheme();
  // useCustomHeader('BMI');
  const {
    params: {data},
  } = useRoute();
  const [loading, setLoading] = useState<boolean>(false);
  const [loader, setLoader] = useState<boolean>(false);
  const [isDateRangeSet, setIsDateRangeSet] = useState<boolean>(false);
  const todaysDate = moment().format('YYYY-MM-DD');
  const currentUser = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );
  const [recommendations, setRecommendations] = useState<RecTypes>();
  const refRBSheet: React.MutableRefObject<any> = useRef<undefined>();
  const [selected, setSelected] = useState<string | undefined>();
  const [isBlurred, setIsBlurred] = useState(false);

  const [selectedTab, setSelectedTab] = useState<number>(6.5);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    getReportData();
  }, [selectedTab, isDateRangeSet, startCalDate, endCalDate]);

  const showModal = ():void => {
    refRBSheet.current.open();
    setIsDateRangeSet(false);
    setStartCalDate('YYYY-MM-DD');
    setEndCalDate('YYYY-MM-DD');
  };
  const hideModal = ():void => {
    refRBSheet.current.close();
  };
  useEffect(() => {
    getParameterRanges();
  }, [data?.id]);

  // useEffect(() => {
  //   setLoader(true);
  //   const timer = setTimeout(() => {
  //     setLoader(false);
  //   }, 100);
  //   return () => clearTimeout(timer); // Cleanup function to clear the timeout
  // }, []);
  // Initial report data
  const getReportData = async (): Promise<void> => {
    try {
      const endDate: string = moment().format('YYYY-MM-DD');

      // Calculate start date (6 months ago, first day of the month)
      const startDate: string = moment()
        .subtract(selectedTab, 'months')
        .startOf('month')
        .format('YYYY-MM-DD');
      setLoading(true);
      const startReportDate =
        startCalDate === 'YYYY-MM-DD' ? startDate : startCalDate;
      const endReportDate = endCalDate === 'YYYY-MM-DD' ? endDate : endCalDate;
      const payload = {
        start_date: startReportDate,
        end_date: endReportDate,
        profile_id: currentUser?.profile_id,
      };

      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = response.data;

      if (!result.status) {
        setReports([]); // or setReports(null)
        setResultData(0);

      } else if (result?.status) {
        setReports(result?.data?.report);
        setResultData(result?.status);
      }
    } catch (error) {
      // console.log('Error fetching report data', error);
    } finally {
      setLoading(false);
    }
  };

  const getParameterRanges = async ():Promise<void> => {
    try {
        setLoader(true);
      const payload:{ parameter_id: any ,profile_id: number | undefined } = {
        parameter_id: data.id,
        profile_id: currentUser?.profile_id,
      };
      const token = await getUserToken();
      const parameter_range_response = await axios.post(
        PARAMETER_RANGES,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const response = parameter_range_response.data;
      if (!response.status) {
        // showNotification('error', 'Error', result?.message);
        // setResultData(response?.result);
        return;
      }
      if (response?.status) {
        setRanges(response?.data?.range);
      }
    } catch (error) {

    }finally{
        setLoader(false);
    }
  };
  useEffect(() => {
    getReportData();
  }, [selectedTab, isDateRangeSet]);
  useEffect(() => {
    getRecommendations();
  }, []);

  const getRecommendations = async ():Promise<void> => {
    try {
      const payload :{ parameter_id: any } = {
        parameter_id: data?.id,
      };
      const token = await getUserToken();
      const res = await axios.post(PARAMETER_RECOMMENDATIONS, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = res.data;
      if (!result.status) {
        // showNotification('error', 'Error', result?.message);
        // setResultData(result?.result);
        return;
      }
      if (result.status) {
        let filterData = result?.data?.recommendation.filter(
          (item: {label: string}) =>
            item.label.toLowerCase() === data?.inference.toLowerCase(),
        );
        setRecommendations(filterData[0]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Function to convert timestamp to the required format
  function formatTimestamp(timestamp: string) {
    return moment(timestamp).format('D MMM');
  }

  // Function to filter data based on parameter ID
  function filterDataByParameterId(reports: any, parameterId: number) {
    const filteredData: {
      report_id: number;
      timeStamp: string;
      parameter: Parameter;
    }[] = [];

    reports?.forEach((report: {parameters: any[]; id: any; timeStamp: any}) => {
      const filteredParameters = report.parameters.filter(
        parameter => parameter.id === parameterId,
      );
      if (filteredParameters.length > 0) {
        filteredData.push({
          report_id: report.id,
          timeStamp: report.timeStamp,
          parameter: filteredParameters[0],
        });
      }
    });
    return filteredData;
  }

  // Filtered data based on parameter ID
  const filteredData = filterDataByParameterId(reports, data?.id); // Change parameter ID as needed
  // Function to sort data based on timestamp in descending order
  const sortedData = filteredData?.sort((a, b) => {
    const dateA = new Date(a.timeStamp);
    const dateB = new Date(b.timeStamp);
    return dateA.getTime() - dateB.getTime();
  });

  const customDataPoint = () => {
    return (
      <View
        style={{
          width: 10,
          height: 10,
          backgroundColor: 'white',
          borderWidth: 2,
          borderRadius: 10,
          marginBottom: 10,
         
        }}
      />
    );
  };

  // Extracting data and formatting it
  const lineData = sortedData?.filter(report => report.parameter.value !== 0).map(report => ({
    value: report.parameter.value,
    dataPointText: report.parameter.value,
    label: formatTimestamp(report.timeStamp),
    customDataPoint: customDataPoint,
    stripColor: 'white',
    dataPointLabelComponent: () => {
      return (
        <View
          style={{
            paddingHorizontal: 10,
            borderRadius: 4,
            marginLeft:10,
     
          }}>
          <Text style={{color: 'white', fontSize: 10,marginBottom:20}}>
            {report.parameter.value}
          </Text>
        </View>
      );
    },
    dataPointLabelShiftY: -8,
    dataPointLabelShiftX: -4,
  }));

 

  const renderDot = (color: any) => {
    return (
      <View
        style={{
          height: responsiveWidth(5),
          width: responsiveWidth(5),
          borderRadius: responsiveWidth(3),
          backgroundColor: color,
          marginRight: 10,
          marginTop: 6,
        }}
      />
    );
  };

  const renderLegendComponent = (item: string | any[] | undefined) => {
    // Calculate the midpoint to split the list into two columns
    const midpoint = Math.ceil(item?.length / 2);

    // Divide the list into two parts
    const firstColumn: string | any[] | undefined = item?.slice(0, midpoint);
    const secondColumn: string | any[] | undefined = item?.slice(midpoint);

    return (
      <View className="flex-row gap-x-2  items-stretch ">
        {/* Render the first column */}
        <View style={{flex: 1,columnGap:10}}>
          {firstColumn?.map((value, index) => {
            let color = hexToRgba(value.color,0.3)
            return (<View
              key={index}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                marginBottom: 10,
                padding:10,
                borderRadius:10,
                backgroundColor:color
              }}>
              {renderDot(value.color)}
              <View className=" flex-1 ">
              <CustomText
                  variant="normal"
                  fontWeight='semibold'
                  style={{
                    fontSize: responsiveFontSize(2.2),
                    color: theme.headingText,
                  }}>
                  {value.range_value}
                </CustomText>
                <CustomText
                  variant="normal"
                  style={{
                    fontSize: responsiveFontSize(1.4),
                    color: theme.headingText,
                    textTransform: 'capitalize',
                  }}>
                  {value.label}
                </CustomText>
               
              </View>
            </View>)
          })}
        </View>

        {/* Render the second column */}
        <View style={{flex: 1}}>
          {secondColumn?.map((value, index) => 
          {
            let color = hexToRgba(value.color,0.3)
            return  (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                  padding:10,
                  borderRadius:10,
                  backgroundColor:color
                }}>
                {renderDot(value.color)}
                <View className=" flex-1">
                 
                  <CustomText
                    variant="normal"
                      fontWeight='semibold'
                    style={{
                      fontSize: responsiveFontSize(2.2),
                      color: theme.headingText,
                      textTransform: 'capitalize',
                    }}>
                    {value.range_value}
                  </CustomText>
                  <CustomText
                     variant="normal"
                     
                     style={{
                      fontSize: responsiveFontSize(1.4),
                      color: theme.headingText,
                      textTransform: 'capitalize',
                     }}>
                    {value.label}
                  </CustomText>
                </View>
              </View>
            )
          }
          )}
        </View>
      </View>
    );
  };
  const minDate:Date = new Date(); // Today
  const maxDate:Date = new Date(6, 3);
  const onDateChange = (date: any, type: string):void => {
    const newDate:string = JSON.stringify(date);
    const newDate1:string = newDate.substring(1, newDate.length - 1);
    const dates:string[] = newDate1.split('T');
    const date1:string[] = dates[0].split('-');
    const day:string = date1[2];
    const month:string = date1[1];
    const year:string = date1[0];

    if (type === 'END_DATE') {
      if (day === undefined) {
        setEndCalDate('YYYY-MM-DD');
      } else {
        setEndCalDate(year + '-' + month + '-' + day);
      }
    } else {
      setStartCalDate(year + '-' + month + '-' + day);
    }
  };

 

  const dateRangeFromCalendar = (): void => {
    if (startCalDate !== 'YYYY-MM-DD' && endCalDate !== 'YYYY-MM-DD') {
      setIsDateRangeSet(true);
      hideModal();
    } else {
      setIsDateRangeSet(false);
      hideModal();
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getReportData();
    setRefreshing(false);
  };
  
  
  return (

      <ScrollView 
        onScroll={handleScroll} 
        showsVerticalScrollIndicator={false} 
        style={{marginTop:-10, backgroundColor:isDarkMode ? Colors.Black : Colors.White}}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="flex-1 ">
          <ImageBackground
            source={IMAGE.bg_pattern_1}
            style={{paddingTop:responsiveHeight(3),}}
            className="px-3 "
            blurRadius={10}>
          <StatusBar
             backgroundColor={isBlurred 
               ? (isDarkMode ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.4)') 
               : 'transparent'}
             barStyle={!isBlurred ? 'light-content' : isDarkMode ? 'light-content' : 'dark-content'}
             translucent={true}
           />
            <View className="flex-row  mt-2 ml-2">
              <ButtonIconHeader
                title={`${data?.name} (${data?.value+data?.unit})`}
                backgroundColor={'transparent'}
                // marginLeft={5}
                titleColor={Colors.White}
                tintColor={Colors.White}
                borderColor={Colors.White}
              />
            </View>
            {/* tabs */}
            <ScrollView
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{justifyContent: 'space-between'}}
              className="  py-3 my-3 ">
              <View className="flex-row items-center justify-between bg-white/10 px-3  py-3 rounded-md w-full">
                {tabs.map((item, index) => {
                  let activeTab = item.month === selectedTab ? true : false;
                  return (
                    <TouchableOpacity
                      key={item.id}

                      className={`py-2   rounded-full ${
                        activeTab ? ' py-2 bg-blue-500 ' : 'border-slate-400'
                      }`}
                      style={{borderWidth: activeTab ? 0 : 1,paddingHorizontal:responsiveWidth(5)}}
                      onPress={() => {
                        setSelectedTab(item.month);
                        setStartCalDate('YYYY-MM-DD');
                        setEndCalDate('YYYY-MM-DD');
                      }}>
                      <CustomText
                        variant="normal"
                        style={{
                          lineHeight: responsiveFontSize(2),
                          fontSize: responsiveFontSize(1.4),
                          color:activeTab ? Colors.White: Colors.borderColor,
                        }}>
                        {item.period}
                      </CustomText>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <View className=" mt-2 " style={{paddingBottom:responsiveHeight(8),}}>
              {/* <BarChart data={barData}  /> */}
              {loading ? (
                <MiniLoader />
              ) : (
                <>
                {reports && reports?.length > 0 ? (
                    <ChartComponent data={lineData} />
                  ) : (
                    <CustomText className='text-red-500 text-xs text-center' variant='normal' fontWeight='semibold'>No data found for the selected date range</CustomText>
                  )}
                  {/* <ChartComponent data={lineData} /> */}
                  <View className='flex-row items-center justify-center gap-2 mt-4'>
                  <TouchableOpacity
                    onPress={showModal}
                    style={{backgroundColor: Colors.Dark}}
                    className="rounded-lg  py-2 mt-4 flex-row self-center  items-center justify-center px-4">
                     <CalendarDaysIcon size={20} color={'white'} />
                    <CustomText
                      variant="small"
                      fontWeight="bold"
                      className="mt-1 ml-2 "
                      style={{color: Colors.White}}>
                      Pick Date
                    </CustomText>
                  </TouchableOpacity>
                {
                  startCalDate !== 'YYYY-MM-DD' && endCalDate !== 'YYYY-MM-DD' &&   <TouchableOpacity
                  onPress={() => {
                    setIsDateRangeSet(false);
                    setSelectedTab(tabs[0].month);
                    setStartCalDate('YYYY-MM-DD');
                    setEndCalDate('YYYY-MM-DD');
                  }}
                  style={{backgroundColor: Colors.Red}} // Adjust color as needed
                  className="rounded-lg py-2 mt-2 flex-row self-center items-center justify-center px-4">
                    <Entypo name={'cross'} size={18} color={'white'} />
                  <CustomText
                    variant="small"
                    fontWeight="bold"
                    className="mt-1 "
                    style={{color: Colors.White}}>
                    Clear
                  </CustomText>
                </TouchableOpacity>
                }
                  </View>

                </>
              )}
            </View>
          </ImageBackground>
        </View>
        <ImageBackground 
              source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}
           
              blurRadius={10}
            className="  -mt-6  pt-4 pb-8"   imageStyle={{borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    }}>
        <View className="flex-row items-center justify-between   p-4 rounded-md  ">
                    {renderLegendComponent(ranges)}
        </View>
        {
          recommendations ? (
            <>
              <View className="flex-row  mb-2 pl-4">
            <CustomText
              variant="heading"
              fontWeight="semibold"
              style={{fontSize: responsiveFontSize(2.2), textAlign: 'left', color:theme.text}}>
              Recommendations
            </CustomText>
          </View>
          <View
            className={`${theme.bgClass}`}
            style={{
              width: responsiveWidth(94),
              height: 'auto',
              borderWidth: 1,
              borderColor: theme.borderColor,
              alignSelf: 'center',
              borderRadius: 10,
            }}>
            {recommendations?.image ? (
              <View
                className="  w-full "
                style={{borderTopLeftRadius: 10, borderTopRightRadius: 10}}>
                <Image
                  source={{
                    uri: recommendations?.image,
                  }}
                  resizeMode="cover"
                  style={{
                    width: '100%',
                    height:250,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                  }}
                />
              </View>
            ) : null}

            <View className=" px-3 py-3 ">
              <CustomText
                
                fontWeight="bold"
                style={{
                  color: theme.headingText,
                  textTransform: 'capitalize',
                  textAlign: 'left',
                  fontSize:responsiveFontSize(2)
                }}>
                {recommendations?.title}
              </CustomText>
              <CustomText
                variant="small"
                fontWeight="regular"
                style={{
                  fontSize: responsiveFontSize(1.5),
                  // lineHeight: 24,
                  color: theme.subText,
                  marginTop: 5,
                  textTransform: 'capitalize',
                  textAlign: 'justify',
                }}>
                {/* {healthDataRange?.definition} */}
                {recommendations?.description}
              </CustomText>
            </View>
          </View>
            </>
          ) : null
        }
        </ImageBackground>
        <RBSheet
        ref={refRBSheet}
        animationType="slide"
        height={responsiveHeight(68)}
        closeOnDragDown={true}
        closeOnPressMask={true}
        closeOnPressBack={true}
        // onOpen={() => setIsModalOpen(true)}
        // onClose={() => setIsModalOpen(false)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
          container: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            alignSelf: 'center',
          },
        }}>
        <View
          style={{flex: 1, padding: 16}}>
          <CustomText
            variant="normal"
            fontWeight='semibold'
            style={{
              color: Colors.Dark,
              fontSize: responsiveFontSize(2),
              textAlign: 'center',
              marginBottom: 18,
             
            }}>
            Select Date Range
          </CustomText>
          <View className="mt-3  ">
            <CalendarPicker
              startFromMonday={true}
              allowRangeSelection={true}
              minDate={maxDate}
              maxDate={minDate}
              
              previousComponent={
                <ICON name={'leftcircleo'} color={Colors.Dark} size={20} />
              }
              nextComponent={
                <ICON name={'rightcircleo'} color={Colors.Dark} size={20} />
              }
              todayBackgroundColor={Colors.Malachite}
              onDateChange={onDateChange}
              selectedDayColor="#66ff33"
              selectedDayTextColor="#000000"
              scaleFactor={375}
              textStyle={{
                fontFamily:'Roboto',
                color: '#000000',
              }}
            />
          </View>

          {startCalDate !== 'YYYY-MM-DD' && endCalDate !== 'YYYY-MM-DD' ? (
            <ButtonLinear
              onPress={dateRangeFromCalendar}
              white
              colors={DarkGradient}
              title={'Show results'}
              style={{marginTop: scale(10), borderRadius: 4}}
            />
          ) : null}
          {/* {startCalDate !== 'YYYY-MM-DD' && endCalDate === 'YYYY-MM-DD' ? (
          <ButtonLinear
          onPress={()=> {
            setStartCalDate('YYYY-MM-DD')
            setEndCalDate('YYYY-MM-DD')
          }}
          white
          colors={DarkGradient}
          title={'Clear'}
          style={{marginTop: scale(14), borderRadius: 4}}
        />
          ) : null} */}
        </View>
      </RBSheet>
      <Loader loading={loader} />
      </ScrollView>
     
  );
};

export default MultipleReportData;

const styles = StyleSheet.create({});
