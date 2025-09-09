import {
  ParamListBase,
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import FastImage from 'react-native-fast-image'

import axios from 'axios';
import Loader from 'components/Loader/Loader';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import {BASIC_CHECK_UP_REPORT, customStyles, NEAREST_CENTER_LIST_API} from 'configs/Const';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import moment from 'moment';
import {StackNavigation} from 'navigation';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {BarChart, LineChart} from 'react-native-chart-kit';
import {ChevronRightIcon} from 'react-native-heroicons/solid';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import {
  BasicReportType,
  Parameter,
  ReportPatientType,
} from 'type/reports/basicReportType';
import {getItem, getUserToken} from 'utils/localStorage/asynStorage';
import {getToastConfig} from 'utils/toastNotification/notifications';

import NotFound from 'components/NotFound/NotFound';
import CircularProgress from 'react-native-circular-progress-indicator';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import MIcon from 'react-native-vector-icons/MaterialIcons';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import {getValueColor} from 'utils/reportColorMapping/reportColorMapping';

import MiniLoader from 'components/Loader/MiniLoader';
import NearestAtmList from 'container/Setting/NearestAtm/NearestAtmList';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {IMAGE} from 'images/Image';
// import { screenWidth } from 'react-native-gifted-charts/src/utils';
import {
  getCurrentLocation,
  requestLocation,
} from 'utils/geoLoaction/localtionUtils';
import scale, {bottomSpacerInList} from 'utils/scale';
import {hexToRgba} from 'configs/Colors';
import {formatDateYearWise, formatFullDateAndTime} from 'utils/time/formatDate';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import RNSpeedometer from 'react-native-speedometer';
import Fonts from 'configs/Fonts';
import {ICON} from 'images/Icon';
import {styles} from '../styles';
import { useTranslation } from 'react-i18next';

const ShowReport = () => {
  const route = useRoute<RouteProp<ParamListBase>>();
  const {navigate, goBack} = useNavigation<StackNavigation>();
  const [loading, setLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const {t} = useTranslation();

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
  });
  const chartConfig = {
    backgroundGradientFrom: 'rgba(0,0,0,0.2)',
    backgroundGradientFromOpacity: 0.2,
    backgroundGradientTo: 'rgba(0,0,0,0.2)',
    backgroundGradientToOpacity: 0.2,

    decimalPlaces: 0, // optional, defaults to 2dp
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  };
  const headerHeight = Dimensions.get('window').height * 0.3; // Adjust this value as per your requirement

  const headerStyle = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1,
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, headerHeight],
            [0, -headerHeight],
            Extrapolate.CLAMP,
          ),
        },
      ],
    };
  });
  const showModal = () => setVisible(!visible);
  const hideModal = () => setVisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    padding: 10,
    width: responsiveWidth(90),
    // height: responsiveHeight(50),
    alignSelf: 'center',
    borderRadius: 10,
    marginBottom: 20,
  };

  const [user, setUser] = useState<ReportPatientType>();
  const {params} = route;
  const currentDate = moment().format('ddd, DD MMMM');
  const [healthCenters, setHealthCenters] = useState([]);
  const [reports, setReports] = useState<BasicReportType>();
  const [healthScoreReport, setHealthScoreReport] = useState<BasicReportType>();
  const [resultData, setResultData] = useState<number | undefined | null>(null);
  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [selectedDays, setSelectedDays] = useState([currentDate]); // Maintain selected days state
  const [activeImprovementTab, setActiveImprovementTab] = useState(false);

  const [serverError, setServerError] = useState({
    isError: true,
    msg: '',
    code: 0,
  });

  const todaysDate = moment().format('YYYY-MM-DD');
  const [selected, setSelected] = useState<string | undefined>();
  const toastConfig = getToastConfig();
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);
  const {theme, isDarkMode} = useTheme();
  const [locationPermissionError, setLocationPermissionError] =
    useState<boolean>(false);
  useLayoutEffect(() => {
    // Only call getNearestCentersList if there is no report data
    if (!reports && location) {
      getNearestCentersList();
    }
  }, [location, reports]);
  useEffect(() => {
    const fetchLocation = async () => {
      // Skip location request if report data is available
      if (reports) {
        return; // Skip location request if report data is available
      }
      const granted = await requestLocation();
      if (granted) {
        getCurrentLocation(setLocationLoading, setLocation);
        setLocationPermissionError(false);
      } else {
        setLocationPermissionError(true);
      }
    };

    fetchLocation();
  }, [reports]);

  const getNearestCentersList = async () => {
    const apiUrl = NEAREST_CENTER_LIST_API;

    try {
      const userToken = await getItem('token');
      const formData = new FormData();
      formData.append('lat', location?.latitude);
      formData.append('long', location?.longitude);
      formData.append('radius', 5);

      const response = await axios.post(apiUrl, formData, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
          Authorization: `${userToken}`,
        },
      });

      const result = response.data;
      if (result?.data) {
        setHealthCenters(result.data.slice(0, 3));
      }

      if (response.status === 500 || response.status === 503) {
        setServerError(true);
      }
    } catch (error) {
      // Handle server errors and server down scenarios
    }
  };
  const currentUserData = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );

  let currentUser: any;
  if (params && params.source === 'records_screen') {
    currentUser = params.user;
  } else {
    currentUser = currentUserData;
  }
  const titleColor = getValueColor(reports?.healthscore);
  const scrollViewRef: React.MutableRefObject<null> = useRef(null);
  const handleDayClick = (date: any) => {
    setSelectedDate(date);
    setSelectedDays([date]);
  };
  useEffect(() => {
    setSelectedDays([currentDate]); // Update selectedDays when component mounts
  }, []);

  useFocusEffect(
    useCallback(() => {
      getReportData();
      getReportHealthScoreData();
    }, [params?.user, reports?.healthscore]),
  );

  const getReportHealthScoreData = async () => {
    // Calculate end date (current date)
    const endDate = moment().format('YYYY-MM-DD');

    // Calculate start date (6 months ago, first day of the month)
    const startDate = moment()
      .subtract(6, 'months')
      .startOf('month')
      .format('YYYY-MM-DD');
    try {
      setLoading(true);
      const payload = {
        start_date: startDate,
        end_date: endDate,
        profile_id: currentUser?.profile_id,
      };

      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = response.data;
      console.log("result------",JSON.stringify(result));
      if (!result.status) {
        return;
      }

      if (result.status) {
        setHealthScoreReport(result?.data?.report);
        // setResultData(result?.result);
      }
    } catch (error) {
      // console.log('Error getReportHealthScoreData', error);
      if (error.response && error.response.status) {
        // console.error('Unauthorized access ATM service:', error.response.data);
        // console.error(
        //   'getReportHealthScoreData message error:',
        //   error.response.data.message,
        // );
        // Handle unauthorized access error
      } else {
        // console.error('Error getReportHealthScoreData:', error.message);
        // Handle other errors
      }
    } finally {
      setLoading(false);
    }
  };

  const openLocationSettings = () => {
    Linking.openSettings();
  };
  // Function to filter data based on parameter ID
  function filterDataByParameterId(reports: any) {
    const filteredData: any = [];

    reports?.forEach((report: {timeStamp: any; healthscore: any}) => {
      if (reports.length > 0) {
        filteredData.push({
          timeStamp: report.timeStamp,
          parameter: report?.healthscore,
        });
      }
    });
    return filteredData;
  }
  const filteredData = filterDataByParameterId(healthScoreReport); // Change parameter ID as needed

  function generateMonthlyAverage(data: any[]) {
    // Initialize an object to store the sum and count of parameters for each month
    const monthlyData = {};

    // Process the input data
    data.forEach(entry => {
      const monthYear = moment(entry.timeStamp).format('YYYY-MM');
      // @ts-ignore
      if (!monthlyData[monthYear]) {
        // @ts-ignore
        monthlyData[monthYear] = {sum: 0, count: 0};
      }
      // @ts-ignore
      monthlyData[monthYear].sum += entry.parameter;
      // @ts-ignore
      monthlyData[monthYear].count += 1;
    });

    // Calculate the average for each month
    const averageData = Object.keys(monthlyData).map(key => {
      const {sum, count} = monthlyData[key];
      return {
        monthYear: key,
        average: sum / count,
      };
    });

    // Format the result
    const labels = averageData.map(item =>
      moment(item.monthYear).format('MMM'),
    );
    const dataSet = averageData.map(item => Math.round(item.average));

    return {
      labels,
      datasets: [
        {
          data: dataSet,
        },
      ],
    };
  }
  // Function to sort data based on timestamp in descending order
  const sortedData = filteredData?.sort(
    (
      a: {timeStamp: string | number | Date},
      b: {timeStamp: string | number | Date},
    ) => {
      const dateA = new Date(a.timeStamp);
      const dateB = new Date(b.timeStamp);
      return dateA.getTime() - dateB.getTime();
    },
  );
  console.log('sortedData', sortedData);
  const formattedData = generateMonthlyAverage(sortedData);
   console.log('formattedData', formattedData);
  // Initial report data
  const getReportData = async (): Promise<void> => {
    try {
      setLoading(true);
      const payload = {
        profile_id: currentUser?.profile_id,
        date: selected,
      };

      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = response.data;
      if (!result.status) {
        // showNotification('error', 'Error', result?.message);
        setResultData(null);
        return;
      }

      if (result.status) {
        setReports(result?.data?.report[0]);
        setResultData(result?.status);
      }
    } catch (error) {
      // console.log('Error fetching report data', error);
      if (error.response && error.response.status) {
        console.error('Unauthorized access ATM service:', error.response.data);

        // Handle unauthorized access error
      } else {
        console.error('Error Show Report:', error.message);
        // Handle other errors
      }
    } finally {
      setLoading(false);
    }
  };
  const windowHeight: number = Dimensions.get('window').height;

  const healthScoreLabel = [
    {
      // name: 'Severe health issues requiring immediate action.',
      id: 1,
      name: t('screens.my_health.health_score'),
      subLabel: 'Severe health issues requiring immediate action.',
      labelColor: '#ff2900',
      activeBarColor: '#ff2900',
    },
    {
      // name: ' Your Current Health Score is Critical',
      id: 2,
      name:  t('screens.my_health.health_score'),
      subLabel: 'Severe health issues requiring immediate action.',
      labelColor: '#ff2900',
      activeBarColor: '#ff2900',
    },
    {
      // name: 'Your Current Health Score is Poor',
      id: 3,
      name:  t('screens.my_health.health_score'),
      subLabel: '	Health issues that require attention and intervention.',
      labelColor: '#ff5400',
      activeBarColor: '#ff5400',
    },
    {
      // name: 'You need Medical Care',
      id: 4,
      name:t('screens.my_health.health_score'),
      labelColor: '#f4ab44',
      activeBarColor: '#f4ab44',
    },

    {
      // name: 'Your Current Health Score is Normal',
      id: 5,
      name:  t('screens.my_health.health_score'),
      subLabel: 'Moderate health, with room for improvements.',
      labelColor: '#14eb6e',
      activeBarColor: '#14eb6e',
    },
    {
      // name: 'Healthy with minor areas for improvement.',
      id: 6,
      name:t('screens.my_health.health_score'),
      subLabel: 'Healthy with minor areas for improvement.',
      labelColor: '#14eb6e',
      activeBarColor: '#14eb6e',
    },
    {
      // name: 'Perfect health with no significant risks or issues.',
      id: 7,
      name: 'Health Score',
      subLabel: 'Perfect health with no significant risks or issues.',
      labelColor: '#00ff6b',
      activeBarColor: '#00ff6b',
    },
  ];
  const getHealthScoreLabel = (score: number) => {
    if (score < 0 || score < 35) {
      return healthScoreLabel[0]; // Too Bad
    } else if (score >= 0 && score < 35) {
      return healthScoreLabel[1]; // Bad
    } else if (score >= 35 && score < 50) {
      return healthScoreLabel[2]; // Medical Care
    } else if (score >= 50 && score < 75) {
      return healthScoreLabel[3]; // Normal
    } else if (score >= 75 && score <= 100) {
      return healthScoreLabel[4]; // Good
    } else {
      return healthScoreLabel[0]; // Default to "Too Bad"
    }
  };
  const handleScrollDown = (cardNumber: number): void => {
    if (scrollViewRef.current) {
      const offset: number = windowHeight * 0.6; // Scroll to 50% of window height
      scrollViewRef.current.scrollTo({y: offset, animated: true});
    }

    if (cardNumber === 2) {
      setActiveImprovementTab(true);
    } else {
      setActiveImprovementTab(false);
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };

  const showMultipleData = (data: any) => {
    navigate('MultipleReportData', {data});
  };

  const improveParameters = reports?.parameters?.filter(
    parameter => parameter.is_improvement,
  );
  const dataToShow: Parameter[] | undefined = activeImprovementTab
    ? improveParameters
    : reports?.parameters;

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

  const handleScrollEvent = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    scrollY.value = event.nativeEvent.contentOffset.y; // Example of using scrollY
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="bg-white"
        ref={scrollViewRef}
        // style={{paddingBottom: responsiveHeight(30), height: '100%'}}
        onScroll={e => {
          handleScrollEvent(e); // Call the defined function
          handleScroll(e); // Call your existing handleScroll function
        }}
        scrollEventThrottle={16}>
        <StatusBar
          backgroundColor={
            isBlurred
              ? isDarkMode
                ? 'rgba(0, 0, 0, 0.4)'
                : 'rgba(255, 255, 255, 0.4)'
              : 'transparent'
          }
          barStyle={
            !isBlurred
              ? 'light-content'
              : isDarkMode
              ? 'light-content'
              : 'dark-content'
          }
          translucent={true}
        />

        {loading ? null : (
          <View className="flex-1">
            <ImageBackground
              source={IMAGE.bg_pattern_1}
              className="  px-3 pb-4  "
              blurRadius={10}>
              <View className=" py-3  pb-8 mt-4 ">
                <View className="flex-row items-center ">
                  <ButtonIconHeader
                    title={''}
                    backgroundColor={'transparent'}
                    marginLeft={5}
                    tintColor={Colors.White}
                    borderColor={Colors.White}
                  />

                  <View className="-ml-2 flex-row">
                    <CustomText
                      variant="normal"
                      fontWeight="bold"
                      style={{
                        color: Colors.White,
                        marginTop: 20,
                      }}>
                      {t('screens.my_health.header_title')}
                    </CustomText>
                  </View>
                </View>
                {resultData && resultData !== 0 ? (
                  <View
                    className=" items-center "
                    style={{paddingTop: responsiveHeight(5)}}>
                    <View
                      className=" bg-black/20 rounded-xl mb-4 "
                      style={{
                        paddingHorizontal: responsiveWidth(4),
                        paddingBottom: responsiveHeight(12),
                        width: '100%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: responsiveHeight(45),
                      }}>
                      <RNSpeedometer
                        value={reports?.healthscore}
                        size={responsiveHeight(43)}
                        minValue={0}
                        allowedDecimal={0}
                        maxValue={100}
                        easeDuration={500}
                        labelStyle={{
                          color: Colors.White,
                          marginTop: 20,
                          fontSize: responsiveFontSize(4),
                        }}
                        labelNoteStyle={{
                          textAlign: 'center',
                          fontSize: responsiveFontSize(2.5),
                          textTransform: 'capitalize',
                          lineHeight: responsiveFontSize(4),
                          fontWeight: 900,
                          fontFamily: Fonts.SemiBold,
                          marginTop: 10,
                        }}
                        // labels={healthScoreLabel}
                        labels={healthScoreLabel}
                      />
                    </View>
                    <View className="mb-2 mt-2">
                      {loading ? (
                        <MiniLoader />
                      ) : (
                        <>
                          <BarChart
                            yLabelsOffset={30}
                            data={formattedData}
                            width={responsiveWidth(95)}
                            height={responsiveHeight(40)}
                            style={{borderRadius: 10, paddingRight: 1}}
                            fromZero={true}
                            fromNumber={100}
                            showValuesOnTopOfBars={true}
                            showBarTops={true}
                            chartConfig={chartConfig}
                            yAxisLabel=""
                            yAxisSuffix=""
                          />
                          {/* <LineChart
                          style={{borderRadius: 10,paddingTop:20}}
                            data={formattedData}
                            width={responsiveWidth(95)}
                            height={responsiveHeight(40)}
                            // verticalLabelRotation={30}
                            chartConfig={chartConfig}
                            bezier
                          /> */}
                          {/* <CustomText
                            variant="normal"
                            fontWeight="bold"
                            className="  text-center"
                            style={{color: Colors.White,}}>
                            Health Scores Trends
                          </CustomText> */}
                        </>
                      )}
                    </View>

                    {/* <View className="flex-row gap-x-4 mt-4">
                      <View
                        className="flex-1"
                        style={{
                          backgroundColor: hexToRgba(Colors.Malachite, 0.9),
                          borderRadius: 10,
                        }}>
                        <TouchableOpacity
                          onPress={() => handleScrollDown(1)}
                          className=" rounded-lg  p-3   ">
                          <View className="flex-row items-center justify-between">
                            <CustomText
                              variant="heading"
                              fontWeight="bold"
                              className="text-white text-3xl">
                              {reports?.parameters?.length}
                            </CustomText>
                            <MIcon
                              name="arrow-outward"
                              size={20}
                              color={Colors.White}
                              style={{marginBottom: 20}}
                            />
                          </View>
                          <CustomText
                            variant="normal"
                            fontWeight="regular"
                            className="text-white "
                            style={{
                              fontSize: responsiveFontSize(1.4),
                              lineHeight: responsiveFontSize(2),
                            }}>
                            Total Health {'\n'} parameters
                          </CustomText>
                        </TouchableOpacity>
                      </View>
                      <View
                        className="flex-1 "
                        style={{
                          backgroundColor: hexToRgba(Colors.Red, 0.8),
                          borderRadius: 10,
                        }}>
                        <TouchableOpacity
                          onPress={() => handleScrollDown(2)}
                          className="rounded-lg  p-3   ">
                          <View className="flex-row items-center justify-between">
                            <CustomText
                              variant="heading"
                              fontWeight="bold"
                              className="text-white text-3xl">
                              {improveParameters?.length}
                            </CustomText>
                            <MIcon
                              name="arrow-outward"
                              size={20}
                              color={Colors.White}
                              style={{marginBottom: 20}}
                            />
                          </View>
                          <CustomText
                            variant="normal"
                            fontWeight="regular"
                            className="text-white "
                            style={{
                              fontSize: responsiveFontSize(1.4),
                              lineHeight: responsiveFontSize(2),
                            }}>
                            Health parameters {'\n'}to improve
                          </CustomText>
                        </TouchableOpacity>
                      </View>
                    </View> */}
                  </View>
                ) : null}
              </View>
            </ImageBackground>
            <ImageBackground
              source={theme.bg_img}
              resizeMode="cover"
              blurRadius={10}
              className=" -mt-6 py-4"
              imageStyle={styles.reportContainer}>
              {resultData && resultData !== 0 ? (
                <CustomText
                  variant="normal"
                  fontWeight="semibold"
                  style={{
                    fontSize: responsiveFontSize(2),
                    textAlign: 'center',
                    marginTop: 15,
                    lineHeight: 24,
                    marginBottom: 20,
                    color: theme.text,
                  }}>
                        {t('screens.my_health.health_insights')}
                </CustomText>
              ) : (
                <View
                  style={{
                    paddingBottom: responsiveHeight(10),
                    // height: responsiveHeight(85),
                  }}>
                  {locationPermissionError && (
                    <View
                      style={{
                        width: responsiveWidth(95),
                        alignSelf: 'center',
                        padding: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: responsiveHeight(5),
                        borderRadius: 5,
                        gap: 10,
                      }}>
                      <FastImage
                        source={ICON.notfound}
                        style={{
                          width: responsiveWidth(45),
                          height: responsiveWidth(50),
                        }}
                      />
                      <CustomText
                        style={{textAlign: 'center', color: Colors.Red}}>
                        Please enable location permission in settings to use
                        this feature.
                      </CustomText>
                      <TouchableOpacity
                        onPress={openLocationSettings}
                        style={{
                          marginTop: 10,
                          paddingHorizontal: responsiveWidth(10),
                          paddingVertical: responsiveHeight(1.5),
                          backgroundColor: Colors.primary,
                          borderRadius: 5,
                        }}>
                        <CustomText
                          style={{textAlign: 'center', color: Colors.White}}>
                          {t('not_found.open_setting')}
                        </CustomText>
                      </TouchableOpacity>
                    </View>
                  )}

                  {!locationLoading && healthCenters?.length > 0 ? (
                    <>
                      <NotFound
                        title={t('not_found.no_records_found')}
                        subTitle={t('not_found.visits_center')}
                        height={
                          visible ? 35 : healthCenters.length > 0 ? 40 : 70
                        }
                        btnEnable={false}
                      />
                      <View className="-mt-3 items-center">
                        <CustomText
                          variant="heading"
                          fontWeight="semibold"
                          style={{color: theme.text}}>
                          {t('not_found.nearby_centers')}
                        </CustomText>
                        <View className="mt-3">
                          {healthCenters?.map((item, index) => (
                            <View className="w-full" key={index}>
                              <NearestAtmList
                                healthCenters={healthCenters}
                                location={location}
                                callingFrom="centers"
                                item={item}
                                index={index}
                              />
                            </View>
                          ))}

                          <ButtonLinear
                             colors={[Colors.primary,Colors.BlueCrayola]}
                            white
                            title={'View all centers'}
                            onPress={() => navigate('NearestAtm')}
                            style={{marginBottom: scale(10), borderRadius: 4}}
                          />
                        </View>
                      </View>
                    </>
                  ) : null}
                </View>
              )}
              <View
                className="my-2 "
                style={{marginBottom: responsiveHeight(2)}}>
                {resultData !== 0
                  ? dataToShow?.map((item, index, array) => {
                      return (
                        <Pressable
                          onPress={() => showMultipleData(item)}
                          className={`px-2 rounded-lg mx-3 py-3 `}
                          style={{
                            borderWidth: 1,
                            borderBottomWidth: 2,
                            borderLeftColor: 'transparent',
                            borderRightColor: 'transparent',
                            borderTopColor: 'transparent',
                            backgroundColor:theme.glassBackground,
                            borderColor:theme.borderColor,
                            borderBottomColor: item.color,
                            marginBottom: bottomSpacerInList(
                              index,
                              array,
                              20,
                              80,
                            ),
                          }}
                          key={`${item.id}+${item.name}`}>
                          <View className="absolute bottom-2 right-2"></View>
                          <View className="flex-row justify-between items-center  mb-1">
                            <View className="flex-row items-center gap-x-3 flex-1  ">
                              {item.icon ? (
                                <View
                                  className={` rounded-lg  items-center justify-center px-2 `}
                                  style={{
                                    height: responsiveHeight(11),
                                    backgroundColor: hexToRgba(
                                      item?.color,
                                      0.2,
                                    ),
                                  }}>
                                  <Image
                                    source={{uri: item.icon}}
                                    style={{
                                      height: responsiveWidth(12),
                                      width: responsiveWidth(18),
                                      resizeMode: 'contain',
                                      tintColor: item.color,
                                    }}
                                  />
                                </View>
                              ) : (
                                <View
                                  className={` rounded-lg  items-center justify-center px-2 `}
                                  style={{
                                    height: responsiveHeight(11),
                                    width: responsiveWidth(22),
                                    backgroundColor: hexToRgba(
                                      Colors.primary,
                                      0.2,
                                    ),
                                  }}>
                                  <Image
                                    source={ICON.reportIconPlaceholder}
                                    style={{
                                      height: responsiveWidth(12),
                                      width: responsiveWidth(18),
                                      resizeMode: 'contain',
                                      tintColor: Colors.primary,
                                    }}
                                  />
                                </View>
                              )}
                              <View className="">
                                <CustomText
                                  variant="normal"
                                  fontWeight="semibold"
                                  style={{
                                    color: item.color,
                                    fontSize: responsiveFontSize(1.8),
                                  }}
                                  className="">
                                  {item.name}
                                </CustomText>
                                <View
                                  className=" my-1 px-2 rounded-full items-center"
                                  style={{
                                    alignSelf: 'flex-start',
                                    backgroundColor: hexToRgba(
                                      item?.color,
                                      0.2,
                                    ),
                                  }}>
                                  <CustomText
                                    variant="normal"
                                    fontWeight="semibold"
                                    style={{
                                      color: item.color,
                                      fontSize: responsiveFontSize(1.2),
                                      lineHeight: responsiveFontSize(1.8),
                                    }}
                                    className="text-xs  capitalize text-center  rounded-full w-auto">
                                    {item.inference}
                                  </CustomText>
                                </View>
                                <CustomText
                                  variant="para"
                                  fontWeight="bold"
                                  style={{color: theme.subText}}
                                  className="  text-xs  mt-1 capitalize font-bold">
                                  {item.value} {item.unit}
                                </CustomText>
                                <CustomText
                                  variant="normal"
                                  fontWeight="semibold"
                                  style={{
                                    color: theme.subText,
                                    fontSize: responsiveFontSize(1.2),
                                  }}
                                  className="mt-1">
                                  {formatFullDateAndTime(reports?.timeStamp)}
                                </CustomText>
                              </View>
                            </View>
                            <View className="flex-row  items-center  ">
                              <ChevronRightIcon size={15} color={item.color} />
                            </View>
                          </View>
                        </Pressable>
                      );
                    })
                  : null}
              </View>
            </ImageBackground>
          </View>
        )}
        <Loader loading={loading} />
      </ScrollView>
    </View>
  );
};

export default ShowReport;
