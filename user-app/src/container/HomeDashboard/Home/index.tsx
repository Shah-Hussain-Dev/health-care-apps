import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Image,
  ImageBackground,
  NativeModules,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  RefreshControl,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Colors} from 'configs';
import Fonts from 'configs/Fonts';

import Geolocation from 'react-native-geolocation-service';

import {Modal, PaperProvider, Portal} from 'react-native-paper';
import MarkerIcon from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  BASIC_CHECK_UP_REPORT,
  GET_HEALTH_ASSESSMENT_VITALS,
  GOOGLE_MAP_API_KEY,
  NEAREST_CENTER_LIST_API,
  SINGLE_USER_API,
} from 'configs/Const';

import Loader from 'components/Loader/Loader';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  getUserToken,
  setItem,
  storeCurrentUser,
} from 'utils/localStorage/asynStorage';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';

import axios from 'axios';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import MiniLoader from 'components/Loader/MiniLoader';
import {CustomText} from 'components/Text/CustomText';
import NearestAtmList from 'container/Setting/NearestAtm/NearestAtmList';
import {ICON} from 'images/Icon';
import {StackNavigation} from 'navigation';
import Geocoder from 'react-native-geocoding';
import {PlusIcon} from 'react-native-heroicons/solid';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/AntDesign';
import {useDispatch} from 'react-redux';
import {switchUser} from 'redux/reducers/currentUserSlice';
import {currentUserType} from 'type/usersTypes';
import {apiCallWithHeader} from 'utils/api/apiCall';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import HealthScoreCard from 'components/HealthScoreCard/HealthScoreCard';
import {useTheme} from 'configs/theme/ThemeProvider';
import CustomButton from 'elements/Buttons/CustomButton/CustomButton';

import {BasicReportType} from 'type/reports/basicReportType';
import ATMServices from '../Sections/ATMServices/ATMServices';
import HealthInsights from '../Sections/HealthInsights/HealthInsights';
import LungTestSection from '../Sections/LungTestSection/LungTestSection';
import {useUserLocation} from 'redux/hooks/useUserLocation';
import {AssessmentDataTypes} from 'container/Account/UserProfile/EditUserProfile/EditUserProfile';
import HealthFeeds from '../Sections/HealthFeeds/HealthFeeds';
import Slider from '../Sections/Slider/Slider';
import {styles} from './homeStyles';
import HealthScoreLoader from 'components/LoadingShimmer/HealthScore';
import LatestHealthReport from '../Sections/LatestHealthReport';
import HealthScoreCardShimmer from 'components/LoadingShimmer/HealthScoreCardShimmer';
import RNOtpVerify from 'react-native-otp-verify';
import SmartDietPlan from '../Sections/SmartDietPlan/SmartDietPlan';
import {BlurView} from '@react-native-community/blur';
import ProfileHeader from 'components/ProfileHeader/ProfileHeader';
import { useQuery } from '@tanstack/react-query';
import { useReportData } from 'services/reportApi';
import { t } from 'i18next';
import { APP_CONFIG } from 'utils/env/config';
import Config from 'react-native-config';
import HealthSnapshot from "components/Home/HealthSnapShot/HealthSnapShot";
import AbhaCard from 'components/Abha/AbhaCard';
import { useTranslation } from 'react-i18next';




const Home = memo(() => {
  useUserLocation();
  const navigation = useNavigation<StackNavigation>();
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const [assessmentData, setAssessmentData] = useState<AssessmentDataTypes>();
  const dispatch = useDispatch();
  const {navigate} = navigation;
  const [miniLoader, setMiniLoader] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState<currentUserType>();
  const [healthCenters, setHealthCenters] = useState([]);
  const [location, setLocation] = useState<{
    address: any;
    longitude?: number;
    latitude?: number;
  }>({address: undefined});
  const {t} = useTranslation();
  const toastConfig = getToastConfig();
  const [posts, setPosts] = useState([]);
  const [index, setIndex] = useState(0);
  const [reportDate, setReportDate] = useState<string | undefined>();
  const [accessTokenForDietPlanner, setAccessTokenForDietPlanner] =
      useState(null);
  const [visible, setVisible] = useState(false);
  const [showScratchCard, setShowScratchCard] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);
  // Use TanStack Query for report data
  const {
    data: reports,
    isLoading: healthScoreLoading,
    error: reportError,
    refetch: refetchReportData,
  } = useReportData(profileData?.profile_id, reportDate);

  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        // getHealthAssessmentdata(),
        refetchReportData(),
        getUser(),
        getNearestCenters(),
      ]);
      showNotification('success', 'Success', 'Data refreshed successfully');
      console.log('Refreshing data');
    } catch (error) {
      showNotification('error', 'Error', 'Failed to refresh data');
      console.log('Error Refreshing data');
    } finally {
      setRefreshing(false);
    }
  }, [refetchReportData]);
  // useEffect(() => {
  //   if (Platform.OS === 'android') {
  //     RNOtpVerify.getHash()
  //       .then(console.log) // You need to add this hash in your OTP SMS message from server
  //       .catch(console.log);

  //     RNOtpVerify.getOtp()
  //       .then(p => {
  //         RNOtpVerify.addListener(message => {
  //           // Extract OTP from the message
  //           const otp = message.match(/\d{6}/)?.[0]; // Adjust regex if needed
  //           if (otp) {
  //             setValue(otp);
  //             verifyOTP(otp); // optional auto submit
  //           }
  //           RNOtpVerify.removeListener(); // Always clean up
  //         });
  //       })
  //       .catch(console.log);

  //     return () => {
  //       RNOtpVerify.removeListener();
  //     };
  //   }
  // }, []);

  // useEffect(() => {
  //   getHealthAssessmentdata();
  // }, []);

  // const getHealthAssessmentdata = async () => {
  //   // console.log('getHealthAssessmentdata reload');
  //   try {
  //     const token = await getUserToken();
  //     const response = await axios.get(GET_HEALTH_ASSESSMENT_VITALS, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //     const result = response.data;
  //     if (result?.status) {
  //       setAssessmentData(result?.data);
  //     }
  //   } catch (error) {
  //     // console.log("error?.response",error)
  //   }
  // };
  let userHeight = profileData?.height;
  let userWeight = profileData?.weight;

  useFocusEffect(
      useCallback(() => {
        const handleBackButton = () => {
          const currentRoute = navigation.getState().routeNames[0];

          if (currentRoute === 'Home') {
            // Custom behavior for the Home screen
            Alert.alert(
                'Are you Sure.',
                'Are you sure you want to close the app?',
                [
                  {text: 'Cancel', onPress: () => null, style: 'cancel'},
                  {text: 'Yes', onPress: () => BackHandler.exitApp()},
                ],
            );
            return true;
          } else {
            // Default behavior for other screens
            return false;
          }
        };

        // Add the back button listener only when the Home screen is focused
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleBackButton,
        );

        // Remove the back button listener when leaving the Home screen
        return () => backHandler.remove();
      }, [navigation]),
  );

  let healthScore = reports?.healthscore ? reports?.healthscore : 0;

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  let address = location?.address
      ?.split(',')
      .slice(3, 4)
      .map(item => item.trim())
      .join(', ');

  const getUser = async () => {
      console.log('getUser called on Home focus'); // Add this line
    try {
      setMiniLoader(true);
      const response = await apiCallWithHeader(SINGLE_USER_API, 'POST');
      const result = response.data;
       storeCurrentUser(result?.profile);
      setProfileData(result?.profile);
      // console.log("result?.profile",result?.profile)
      dispatch(switchUser(result?.profile));
     
    } catch (error) {
    } finally {
      setMiniLoader(false);
    }
  };

  useEffect(() => {
    if (profileData) {
      checkUserRegisteredForSmartDietPlan();
    }
  }, [profileData]);

  useFocusEffect(
      useCallback(() => {
        getUser();
      }, []),
  );

  useEffect(() => {
    getNearestCenters();
  }, [location]);

  // Set initial first item index to the middle of the data array
  const initialFirstItemIndex = Math.floor(posts.length / 2);

  useEffect(() => {
    // Set the active dot index to match the initial first item
    setIndex(initialFirstItemIndex);
  }, [initialFirstItemIndex]);

  // console.log("location",JSON.stringify(location, null, 2));
  const getNearestCenters = async () => {
    const apiUrl = NEAREST_CENTER_LIST_API;
    // setMiniLoader(true);
    try {
      const formData = new FormData();
      formData.append('lat', location?.latitude);
      formData.append('long', location?.longitude);
      formData.append('radius', 10);

      const response = await axios.post(apiUrl, formData, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status !== 200) {
        throw new Error('Network response was not ok');
      }

      const {data} = response;
      if (data && data.data) {
        const firstRow = data.data.slice(0, 8);
        setHealthCenters(firstRow);
      } else {
        throw new Error('No data found');
      }
    } catch (error) {
      // console.error('Error:', error.message);
    } finally {
      // Regardless of success or failure, always set loader to false
      // setMiniLoader(false);
    }
  };
  const getCurrentLocation = useCallback(async (): Promise<void> => {
    try {
      const position = await new Promise((resolve, reject): void => {
        Geolocation.getCurrentPosition(
            position => resolve(position),
            error => reject(error),
            {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
        );
      });

      if (!position) {
        Alert.alert('Location Error', 'Please Enable Location.');
        return;
      }

      const {latitude, longitude} = position?.coords;
      Geocoder.init(GOOGLE_MAP_API_KEY);

      const json = await Geocoder.from(latitude, longitude);

      if (!json.results || json.results.length === 0) {
        throw new Error('Address not found');
      }

      const address = json.results[0].formatted_address;

      setLocation({longitude, latitude, address});
      await setItem('location', JSON.stringify({longitude, latitude, address}));
    } catch (error) {
      // console.error('Error getting location:', error.message);
      // Alert.alert('Location Error', 'Failed to fetch location.');
      // You can also use ToastAndroid.show if preferred
    }
  }, [setLocation]);

  // Step 1 to check the user is register or not
  const checkUserRegisteredForSmartDietPlan = async () => {
    try {
      const userName = profileData?.first_name.split(' ').join('');
      const userKey = 'YOLO2024';
      const userId = 'yolo-' + userName + '-' + profileData?.user_id;

      const response = await axios.get(
          `http://app.smartdietplanner.com/api/getTokenExternal?key=${userKey}&userId=${userId}`,
      );
      const result = response.data;
      if (!result.accessToken) {
        // console.log(
        //   'Step 1 - token not found and should redirect to registration ',
        //   result,
        // );
        // handleAddSmartDietPlan();
        setAccessTokenForDietPlanner(null);
      } else {
        // navigateDietScreen(result?.accessToken);
        setAccessTokenForDietPlanner(result?.accessToken);
        // console.log('Step 1 - token  found and redirect to step 3', result);
      }
    } catch (error) {
      console.log('Error getting in Smart Diet', error);
    }
  };

  // Step 2 User Registeration
  const handleAddSmartDietPlan = async (): Promise<void> => {
    try {
      // Step 2 User Registeration
      // console.log(' Step 2 User Registeration');
      const userName = profileData?.first_name.split(' ').join('');

      const userRegisterData = {
        profile: {
          email: 'yolo-' + userName + '-' + profileData?.user_id,
          name: profileData?.first_name,
        },
        demographic: {
          gender: {
            code: 'G1',
            gender: profileData?.gender == 0 ? 'Male' : 'Female',
          },
          height: {
            unit: 'cm',
            value: Number(userHeight),
            ischecked: true,
          },
          weight: {
            unit: 'kg',
            value: Number(userWeight),
            ischecked: true,
          },
          age: {
            code: 'A3',
            label: '23 to 28 years',
            avg_age: profileData?.age,
          },
        },
      };
      console.log(
          'userRegisterData',
          JSON.stringify(userRegisterData, null, 2),
      );
      const DIET_API_URL =
          'https://app.smartdietplanner.com/api/authenticateExternal?key=YOLO2024';
      const response = await axios.post(DIET_API_URL, userRegisterData);
      console.log(
          'Smart Diet Response-----------------',
          JSON.stringify(response.data, null, 2),
      );
      if (!response?.data?.access_token) {
        console.log(' Step 2  token not found');
        showNotification('error', 'Error', 'Error occurred');
        // console.log(' if response?.data', response?.data);
      } else {
        navigateDietScreen(response?.data?.access_token);
        console.log(' Step 2  token  found');
      }
    } catch (error) {
      console.log('getting error while regieter smart diet', error);
    }
  };

  // Step 3 Onboarding the User
  const navigateDietScreen = (token: string): void => {
    let clientId = 'yolo';
    let source = `https://onboarding.smartdietplanner.com/read?token=${token}&clientId=${clientId}&type=1`;
    // showNotification("success","Success","Already registered for smart diet plan 1111");
    navigate('CustomWebView', {source: source, name: 'Smart Diet Plan'});
  };

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      await getCurrentLocation();
    };
    let id: number = setTimeout(() => {
      fetchData();
    }, 1000);

    return () => clearTimeout(id);
  }, []);

  const handleSmartDiet = (): void => {
    if (!profileData?.height && !profileData?.weight) {
      showModal();
    } else {
      handleAddSmartDietPlan();
    }
  };

  const showModal = () => bottomSheetRef.current?.open();
  const hideModal = () => bottomSheetRef.current?.close();

  const containerStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 10,
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };

  const bottomSheetRef = useRef<RBSheet>(null);

  return (
      <PaperProvider>
        <ImageBackground
            source={theme.bg_img}
            style={{flex: 1, paddingTop: responsiveHeight(6)}}
            blurRadius={5}>
          <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
          <ScrollView
              scrollEventThrottle={16}
              showsVerticalScrollIndicator={false}
              onScroll={handleScroll}
              nestedScrollEnabled={true}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }>
            <View
                style={{
                  paddingBottom: responsiveHeight(15),
                  flex: 1,
                  // paddingTop: responsiveHeight(3),
                  backgroundColor: 'transparent',
                }}>
              <View style={styles.greetingContainer}>
                <ProfileHeader address={address}  />
              </View>

              {/*Health snapshot */}
              {/* <View className="relative" style={{height:responsiveHeight(100)}}>
                <HealthSnapshot/>
              </View> */}

              <View style={styles.contentContainerStyle}>
                {healthScoreLoading && !reports?.healthscore ? (
                    <View className="mt-3">
                      <HealthScoreCardShimmer />
                    </View>
                ) : reports?.healthscore ? (
                    <HealthScoreCard
                        reports={reports}
                        healthScore={healthScore}
                    />
                ) : null}
                
                {/* Latest Report */}
                <View>
                  <LatestHealthReport data={profileData} />
                </View>
                {/* Health Insights */}
                <View>
                  {reports?.parameters?.length !== 0 ? <HealthInsights /> : null}
                </View>

                {/* Banner Slider */}
              <View>
               <AbhaCard/>
                <Slider />
                {/* Upcoming Appointment */}
                {/* <UpComingAppointment /> hide for first release */}
                {/* Upcoming Appointment */}
                {/* Doctor Speciality  */}
                {/* <DoctorSpeciality /> */}
                {/*  Doctor Speciality  */}
                {/* Doctor List */}
                {/* <DoctorList />  hide for first release */}
                {/* Doctor List */}
              </View>
              {/* Smart Diet Plan */}
              {/* <View>
              
                <SmartDietPlan
                  accessTokenForDietPlanner={accessTokenForDietPlanner}
                  handleSmartDiet={handleSmartDiet}
                  navigateDietScreen={navigateDietScreen}
                />
              </View> */}
                {/* Nearest Health Centers  */}
                <View>
                  {healthCenters.length !== 0 ? (
                      <View
                          className="flex-row  justify-between items-center  mx-4"
                          style={{marginTop: responsiveHeight(2)}}>
                        <View className="flex-row gap-2 items-center mb-1 ">
                          <CustomText
                              fontWeight="semibold"
                              style={{
                                fontSize: responsiveFontSize(2),
                                color: theme.headingText,
                              }}>
                            {
                              t('sections.nearest_centers')
                            }
                          </CustomText>
                        </View>
                        <Pressable
                            onPress={() => navigate('NearestAtm')}
                            className="flex-row items-center gap-1">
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
                  ) : null}

                  {healthCenters.length !== 0 ? (
                      <ScrollView
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={{
                            width: miniLoader ? '100%' : 'auto',
                            marginBottom: 10,
                          }}
                          className="">
                        {miniLoader ? (
                            <View className=" mx-3 flex-1 justify-center items-center self-center w-full">
                              <MiniLoader />
                            </View>
                        ) : (
                            // Iterate through healthCenters by increments of two
                            <View>
                              <View style={{flexDirection: 'row'}}>
                                {healthCenters.slice(0, 4).map((item, index) => (
                                    <TouchableOpacity key={index} className="mt-2">
                                      <NearestAtmList
                                          healthCenters={healthCenters.slice(0, 4)}
                                          callingFrom={'home'}
                                          item={item}
                                          index={index}
                                          location={location}
                                      />
                                    </TouchableOpacity>
                                ))}
                              </View>

                              <View style={{flexDirection: 'row'}}>
                                {healthCenters.slice(4, 8).map((item, index) => (
                                    <TouchableOpacity key={index} className="mt-2">
                                      <NearestAtmList
                                          healthCenters={healthCenters.slice(4, 8)}
                                          callingFrom={'home'}
                                          item={item}
                                          index={index}
                                          location={location}
                                      />
                                    </TouchableOpacity>
                                ))}
                              </View>
                            </View>
                        )}
                      </ScrollView>
                  ) : null}
                </View>
                {/* Lung Test  */}
                <LungTestSection />
                {/* Lung Test end  */}

                {/* Atm services list */}
                <ATMServices />
                {/* Atm services list end  */}
                {/* Health Feeds   */}
                <HealthFeeds />
                {/* Health Feeds end  */}
                {/* Footer */}
              </View>
              <Loader loading={loading} />
              {/* <Toast config={toastConfig} position="bottom" /> */}
            </View>
          </ScrollView>
        </ImageBackground>
        <Portal>
          <RBSheet
              ref={bottomSheetRef}
              height={responsiveHeight(40)}
              openDuration={250}
              customStyles={{
                container: {
                  backgroundColor: theme.background,
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  padding: responsiveWidth(2),
                },
                draggableIcon: {
                  backgroundColor: Colors.Gray,
                },
                // wrapper: {
                //   backgroundColor: 'rgba(0, 0, 0, 0.8)',
                // },
              }}
              closeOnDragDown={true}
              closeOnPressMask={true}
              onClose={() => setVisible(false)}>
            {/* <TouchableOpacity
            onPress={hideModal}
            className="items-end absolute top-0 right-2"
            style={{zIndex: 1}}
            activeOpacity={0.7}
          >
            <Icon name="closecircleo" size={20} color={Colors.Gray} />
          </TouchableOpacity> */}
            <View
                className={`items-center py-2`}
                style={{
                  zIndex: 1,
                  width: '100%',
                  flex: 1,
                  justifyContent: 'center',
                }}>
              <View
                  style={{alignItems: 'center', marginBottom: 12, marginTop: 8}}>
                <Icon
                    name="exclamationcircle"
                    size={40}
                    color={Colors.RedNeonFuchsia}
                />
              </View>
              <CustomText
                  style={{
                    textAlign: 'center',
                    fontSize: responsiveFontSize(2.2),
                    color: theme.headingText,
                    fontWeight: 'bold',
                    marginBottom: 8,
                  }}>
                Height and Weight are required to use Smart Diet Plan Feature.
              </CustomText>
              <View
                  style={{
                    width: '80%',
                    borderBottomWidth: 1,
                    borderBottomColor: Colors.borderColor,
                    borderStyle: 'dashed',
                    marginVertical: 10,
                  }}
              />
              <CustomText
                  style={{
                    textAlign: 'center',
                    fontSize: responsiveFontSize(1.8),
                    color: Colors.Gray,
                    marginBottom: 24,
                  }}>
                Please add height and weight in your profile.
              </CustomText>
              <View
                  className="flex-row items-center justify-between gap-x-6"
                  style={{width: '100%', marginTop: 0, marginBottom: 12}}>
                <CustomButton
                    title="Cancel"
                    variant="outline"
                    size="lg"
                    color="gray"
                    style={{flex: 1, marginRight: 8}}
                    onPress={hideModal}
                />
                <CustomButton
                    title="Update Profile"
                    variant="solid"
                    size="lg"
                    style={{flex: 1, marginLeft: 8}}
                    onPress={() => {
                      navigate('EditProfile', {currentUser: profileData});
                      hideModal();
                    }}
                />
              </View>
            </View>
          </RBSheet>
        </Portal>
      </PaperProvider>
  );
});

export default memo(Home);
