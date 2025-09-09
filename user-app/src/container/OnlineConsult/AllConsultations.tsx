import {
  startUpdateFlow,
  UpdateFlow,
} from '@gurukumparan/react-native-android-inapp-updates';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import React, {memo, useCallback, useState} from 'react';
import {
  ImageBackground,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenHeight,
} from 'react-native-responsive-dimensions';

import AppointmentCard from 'components/AppointmentCard/AppointmentCard';
import MiniLoader from 'components/Loader/MiniLoader';
import NotFound from 'components/NotFound/NotFound';
import Fonts from 'configs/Fonts';
import {StackNavigation} from 'navigation';
import {getVersion} from 'react-native-device-info';
import {PlusIcon} from 'react-native-heroicons/solid';
import {AppointmentType} from 'type/appointment';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {getCurrentUser} from 'utils/localStorage/asynStorage';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import moment from 'moment';
import CancelledScreen from './CancelledScreen';
import CompletedScreen from './CompletedScreen';
import UpcomingScreen from './UpcomingScreen';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {useTheme} from 'configs/theme/ThemeProvider';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {BACKGROUND_IMAGE} from 'images/Image/background';

const Tab = createMaterialTopTabNavigator();
export const renderAppointments = (
  type: string,
  appointments: AppointmentType[],
) => {
  const appointmentsData = appointments
    ?.filter(item => item.appointment.status === type)
    ?.map((item, index, arrayData) => (
      <AppointmentCard
        data={item}
        type={type}
        index={index}
        key={index}
        resultData={arrayData}
      />
    ));
  const {navigate} = useNavigation<StackNavigation>();
  if (!appointmentsData?.length) {
    return (
      <View style={{marginTop: responsiveHeight(-2)}}>
        <NotFound
          title="No Consultation Found."
          subTitle="You can start a new consultation with our qualified doctors."
          btnTitle="Consult Now"
          btnColor={Colors.Malachite}
          btnBorder={Colors.Malachite}
          borderRadius={100}
          btnEnable
          onPress={() => navigate('OnlineConsult')}
        />
      </View>
    );
  }
  return appointmentsData;
};

interface TabScreenProps {
  allAppointments: AppointmentType[];
  loading: boolean;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const AllConsultations: React.FC = () => {
  const navigation = useNavigation<StackNavigation>();
  const [allAppointments, setAllAppointments] = useState<AppointmentType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [isBlurred, setIsBlurred] = useState(false);
  const {theme, isDarkMode} = useTheme();

  const getAllAppointments = async () => {
    setLoading(true);
    try {
      const user = await getCurrentUser();
      const res = await apiCallWithHeader('patients/appointments', 'POST', {
        id: user?.profile_id,
      });
      if (res.status.result) {
        setAllAppointments(res.data.profiles);
      }
    } catch (error) {
      console.log('Error fetching appointments', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAllAppointments();
    }, []),
  );
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  return (
    <>
      <View style={[styles.container]}>
        <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />

        <ImageBackground
          blurRadius={10}
          source={
            isDarkMode
              ? BACKGROUND_IMAGE.bg_full_black
              : BACKGROUND_IMAGE.light_b_1
          }
          style={styles.header}>
          <ButtonIconHeader
            title={'All Consultations'}
            titleColor={theme.text}
            tintColor={theme.text}
          />
          <Pressable
            onPress={() => navigation.navigate('OnlineConsult')}
            style={[
              styles.addButton,
              {
                borderColor: Colors.Malachite,
                borderWidth: 1,
                justifyContent: 'center',
                flexDirection: 'row',
                alignItems: 'center',
              },
            ]}>
            <PlusIcon size={17} color={Colors.Malachite} />
            <Text style={styles.addButtonText}> Add New</Text>
          </Pressable>
        </ImageBackground>
        <Tab.Navigator
          screenOptions={({route}) => ({
            tabBarLabel: route.name,
            tabBarActiveTintColor: Colors.White,
            tabBarInactiveTintColor: theme.headingText,
            tabBarScrollEnabled: true,
            tabBarPressColor: 'transparent',
            tabBarStyle: {
              backgroundColor: theme.background,
              elevation: 0,
            },
            tabBarIndicatorStyle: {
              height: '100%',
              backgroundColor: Colors.primary,
              borderRadius: 10,
              marginHorizontal: 5,
            },
            tabBarLabelStyle: {
              fontSize: responsiveFontSize(1.7),
              textTransform: 'uppercase',
            },
          })}>
          <Tab.Screen name="Upcoming">
            {props => (
              <ImageBackground
                blurRadius={10}
                style={{
                  flex: 1,
                  paddingBottom: responsiveHeight(5),
                  paddingTop: 20,
                }}
                source={
                  isDarkMode
                    ? BACKGROUND_IMAGE.bg_full_black
                    : BACKGROUND_IMAGE.light_b_1
                }
                className="pt-4">
                <UpcomingScreen
                  {...props}
                  allAppointments={allAppointments}
                  loading={loading}
                />
              </ImageBackground>
            )}
          </Tab.Screen>

          <Tab.Screen name="COMPLETED">
            {props => (
              <ImageBackground
                blurRadius={10}
                style={{
                  flex: 1,
                  paddingBottom: responsiveHeight(5),
                  paddingTop: 20,
                }}
                source={
                  isDarkMode
                    ? BACKGROUND_IMAGE.bg_full_black
                    : BACKGROUND_IMAGE.light_b_1
                }
                className="pt-4 bg-red-300">
                <CompletedScreen
                  {...props}
                  allAppointments={allAppointments}
                  loading={loading}
                />
              </ImageBackground>
            )}
          </Tab.Screen>
          <Tab.Screen name="CANCELLED">
            {props => (
              <ImageBackground
                blurRadius={10}
                style={{
                  flex: 1,
                  paddingBottom: responsiveHeight(5),
                  paddingTop: 20,
                }}
                source={
                  isDarkMode
                    ? BACKGROUND_IMAGE.bg_full_black
                    : BACKGROUND_IMAGE.light_b_1
                }
                className="pt-4 bg-red-300">
                <CancelledScreen
                  {...props}
                  allAppointments={allAppointments}
                  loading={loading}
                />
              </ImageBackground>
            )}
          </Tab.Screen>
          <Tab.Screen name="MISSED">
            {props => (
              <ImageBackground
                blurRadius={10}
                style={{
                  flex: 1,
                  paddingBottom: responsiveHeight(5),
                  paddingTop: 20,
                }}
                source={
                  isDarkMode
                    ? BACKGROUND_IMAGE.bg_full_black
                    : BACKGROUND_IMAGE.light_b_1
                }
                className="pt-4 bg-red-300">
                <CancelledScreen
                  {...props}
                  allAppointments={allAppointments}
                  loading={loading}
                />
              </ImageBackground>
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: getStatusBarHeight() - 10,
    paddingBottom: 10,
    paddingHorizontal: 15,
    backgroundColor: 'transparent',
  },
  addButton: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 20,
    borderRadius: 50,
  },
  addButtonText: {
    color: Colors.Malachite,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.Regular,
  },
});

export default memo(AllConsultations);
