import {BlurView} from '@react-native-community/blur';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Colors, Routes} from 'configs';
import {useTheme} from 'configs/theme/ThemeProvider';
import Home from 'container/HomeDashboard/Home';
import ShowReport from 'container/MyRecord/MyRecord/ShowReport';
import AllConsultations from 'container/OnlineConsult/AllConsultations';
import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  CalendarDaysIcon,
  ChartBarIcon,
  HomeIcon as HomeIconOutline,
  MapPinIcon,
  UserIcon as UserOutline,
} from 'react-native-heroicons/outline';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Theme from 'style/Theme';
import SettingStack from './SettingStack';
import NearestAtm from 'container/Setting/NearestAtm/NearestAtm';
import AIChatBot from 'container/AIChatbot';
import LottieView from 'lottie-react-native';
import {LOTTIE} from 'assets/lottifies';
import { ICON } from 'images/Icon';
import MyRecordType from 'container/MyRecord/MyRecord/MyRecordType';
import { useTranslation } from 'react-i18next';
const Tab = createBottomTabNavigator();

const MainTab = () => {
  const tabBarStyle = {};
  const {t} = useTranslation();

  const {theme, isDarkMode} = useTheme(); //for global theme toggle

 const styles = StyleSheet.create({
  tabButtonContainer: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(20),
    paddingVertical:5,
    borderRadius:15,
    gap:0
  },
  tabIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelActive: {
    color: Colors.White,
    fontSize: responsiveFontSize(1.5),
    marginTop: 5,
    textAlign: 'center',
    // fontWeight:'bold'
  },
  labelInActive: {
    color: theme.inActiveLabel,
    fontSize: responsiveFontSize(1.4),
    textAlign: 'center',
    marginTop: 5,
  },
});
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          display: route.name === Routes.AIChatBot ? 'none' : 'flex',
          position: 'absolute',
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          height: responsiveHeight(9),
          borderTopWidth: 0,
          borderTopColor: 'transparent',
        },
        tabBarBackground: (): any => {
          return (
            <View
              style={{
                ...StyleSheet.absoluteFillObject,
                borderTopLeftRadius: 25,
                borderTopRightRadius: 25,
                overflow: 'hidden',
                elevation: 5,
              }}>
              <BlurView
                style={{flex: 1}}
                blurType={isDarkMode ? 'light' : 'dark'}
                blurAmount={15}
                overlayColor={
                  theme.tabBackground
                }
              />
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  borderTopLeftRadius: 25,
                  borderTopRightRadius: 25,
                  borderWidth: 0,
                }}
              />
            </View>
          );
        },
      })}
      initialRouteName={Routes.Home}>
      <Tab.Screen
        name={Routes.Home}
        component={Home}
        options={{
          headerShown: false,
          tabBarLabel: () => null,
        tabBarIcon: ({ focused }) => (
            <View style={[styles.tabButtonContainer,{backgroundColor:focused ? Colors.primary : ''}]}>
              <HomeIconOutline
                color={focused ? Colors.White : theme.inActiveLabel}
                size={responsiveFontSize(3)}
              />
              <Text style={focused ? styles.labelActive : styles.labelInActive}>
                {t('bottom_tab.home')}
              </Text>
            </View>),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      />
      {/* Appointment hide for first release  */}

     
      {/* <Tab.Screen
        name={Routes.AllConsultations}
        component={AllConsultations}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
            <View
              style={{
                height: responsiveHeight(4.1),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 50,
                }}>
                <CalendarDaysIcon
                  color={focused ? Colors.primary : theme.subText}
                  size={30}
                />
                <Text
                    style={
                      focused
                        ?  {
                          color: Colors.primary,
                          fontSize: responsiveFontSize(1.5),
                          marginTop:5
                        }
                        : styles.labelInActive
                    }>
                    Appointments
                  </Text>
                 
              </View>
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      /> */}

      <Tab.Screen
        name={Routes.ShowReport}
        component={ShowReport}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
            <View style={[styles.tabButtonContainer,{backgroundColor:focused ? Colors.primary : ''}]}>
              <MaterialCommunityIcons
                name="heart-plus-outline"
                color={focused ? Colors.White : theme.inActiveLabel}
                size={responsiveFontSize(3.5)}
              />
              <Text
                  style={
                    focused
                      ?  {
                        color: Colors.White,
                        fontSize: responsiveFontSize(1.5),
                        // marginTop:5
                      }
                      : styles.labelInActive
                  }>
                 {
                    t('bottom_tab.my_health')
                 }
                </Text>
               
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      />
      {
        /* <Tab.Screen
        name={Routes.AIChatBot}
        component={AIChatBot}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
            <View
              style={{
                justifyContent: 'center',
                paddingHorizontal: 5,
                alignItems: 'center',
              }}>
              <LottieView
                source={LOTTIE.ai_mic}
                autoPlay
                loop
                style={{
                  marginTop: -10,
                  width: responsiveWidth(30),
                  height: responsiveHeight(30),
                }}
              />
               
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      />*/
      }
      {/* <Tab.Screen
        name={Routes.MyRecord}
        component={MyRecordType}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
            <View
              style={{
                height: responsiveHeight(4.1),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={styles.tabButtonContainer} >
                <Image 
                source={ICON.health_report}
                style={{
                  height: responsiveHeight(3.8),
                  width: responsiveWidth(60),
                  tintColor: focused ? Colors.primary : theme.subText,
                }}
                resizeMode="contain"

                />
                <Text
                    style={
                      focused
                        ?  {
                          color: Colors.primary,
                          fontSize: responsiveFontSize(1.5),
                          marginTop:5
                        }
                        : styles.labelInActive
                    }>
                    Report
                  </Text>
                 
              </View>
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      /> */}
      <Tab.Screen
        name={Routes.NearestAtm}
        component={NearestAtm}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
          <View style={[styles.tabButtonContainer,{backgroundColor:focused ? Colors.primary : ''}]}>
              <MapPinIcon
                  color={focused ? Colors.White : theme.inActiveLabel}
                  size={responsiveFontSize(3)}
                />
                <Text
                    style={
                      focused
                        ?  styles.labelActive
                        : styles.labelInActive
                    }>
                    {
                      t('bottom_tab.centers')
                    }
                  </Text>
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      />
      
      <Tab.Screen
        name={Routes.SettingStack}
        component={SettingStack}
        options={{
          headerShown: false,
          tabBarLabel: tabInfo => null,
          tabBarIcon: ({focused}) => (
           <View style={[styles.tabButtonContainer,{backgroundColor:focused ? Colors.primary : ''}]}>
              <UserOutline
                color={focused ? Colors.White : theme.inActiveLabel}
                size={responsiveFontSize(3)}
              />
              <Text
                  style={
                    focused
                      ?  {
                        color: Colors.White,
                        fontSize: responsiveFontSize(1.5),
                        marginTop:5
                      }
                      : styles.labelInActive
                  }>
                  {t('bottom_tab.account')}
                </Text>
            </View>
          ),
          tabBarButton: props => <TouchableOpacity {...props} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTab;
