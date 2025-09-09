import { useNavigation } from '@react-navigation/native';
import {
  CardStyleInterpolators,
  StackNavigationProp,
  createStackNavigator
} from '@react-navigation/stack';
import NotificationItem from 'components/Notification/NotificationItem';
import { Routes } from 'configs';
import Login from 'container/Account/Login';
import EditUserProfile from 'container/Account/UserProfile/EditUserProfile/EditUserProfile';
import UserProfile from 'container/Account/UserProfile/UserProfile';
import UserTimeLine from 'container/Account/UserTimeline';
import VerifyPhoneNumber from 'container/Account/VerifyPhoneNumber';
import BookAppointmentDetail from 'container/BookAppointment/BookAppointmentDetail';
import BookAppointmentDetailReview from 'container/BookAppointment/BookAppointmentDetailReview';
import BookAppointmentSuccessfull from 'container/BookAppointment/BookAppointmentSuccessfull';
import SelectVisitTime from 'container/BookAppointment/SelectVisitTime';
import DoctorProfile from 'container/DoctorProfile';
import ViewReport from 'container/MyRecord/MyRecord/ViewReport';
import OnBoarding from 'container/OnBoarding';
import OnlineConsult from 'container/OnlineConsult';
import AppointmentDetails from 'container/OnlineConsult/AppointmentDetails/AppointmentDetails';
import VideoCall from 'container/OnlineConsult/TeleConsultation/VideoCall';
import AboutUs from 'container/Setting/AboutUs';
import AvailableDoctors from 'container/Setting/AvailableDoctors/AvailableDoctors';
import HelpAndSupport from 'container/Setting/HelpAndSupport';
import NearestAtm from 'container/Setting/NearestAtm/NearestAtm';
import PrivacyPolicy from 'container/Setting/PrivacyPolicy';
import TermsAndConditions from 'container/Setting/TermsAndConditions';
import React, { memo, useEffect, useState } from 'react';
import { getItem } from 'utils/localStorage/asynStorage';
import MainTab from './MainTab';

import notifee, { EventType } from '@notifee/react-native';
import HealthATMTestCategoryList from 'components/CategoryList';
import LungTest from 'components/Home/Tests/LungTest/LungTest';
import LungTestResult from 'components/Home/Tests/LungTest/LungTestResult';
import CustomWebView from 'components/WebView';
import { ScreenParams } from 'configs/Routes';
import { useTheme } from 'configs/theme/ThemeProvider';
import SignUpPhone from 'container/Account/SignUp/MultiStepForm';
import SignUpBasicDetails from 'container/Account/SignUp/MultiStepForm/SignUpBasicDetails';
import SignUpPersonalDetails from 'container/Account/SignUp/MultiStepForm/SignUpPersonalDetails';
import AppointmentPackage from 'container/BookAppointment/AppointmentPackage';
import CancelAppointment from 'container/BookAppointment/CancelAppointment';
// import ChatScreen from 'container/ChatScreen/ChatScreen';
import HealthAssessmentScreen from 'container/HealthAssessment/HealthAssessmentScreen';
import Feeds from 'container/HomeDashboard/Feeds/Feeds';
import FeedsDetails from 'container/HomeDashboard/Feeds/FeedsDetails';
// import FeedDetails from 'container/HomeDashboard/Sections/Feeds/FeedsDetails';
import HealthSummary from 'container/GenerateHealthSummary/HealthSummary';
import MedicalServiceDetails from 'container/MedicalServices/MedicalServiceDetails';
import AllReports from 'container/MyRecord/MyRecord/AllReports';
import ParameterWiseReport from 'container/MyRecord/MyRecord/AllReports/ParameterWiseReport';
import BasicHealthList from 'container/MyRecord/MyRecord/BasicHealth/BasicHealthList';
import MultipleReportData from 'container/MyRecord/MyRecord/BasicHealth/MultipleReportData';
import ReportResult from 'container/MyRecord/MyRecord/BasicHealth/ReportResult';
import MyRecordType from 'container/MyRecord/MyRecord/MyRecordType';
import PrescriptionReport from 'container/MyRecord/MyRecord/PrescriptionReports';
import ShowReport from 'container/MyRecord/MyRecord/ShowReport';
import TeleConsultation from 'container/OnlineConsult/TeleConsultation';
import DeleteAccount from 'container/Setting/Account/DeleteAccount';
import FamilyMembersAccount from 'container/Setting/Account/FamilyMembers/FamilyMembersAccount';
import Permission from 'container/Setting/Permissions';
import PermissionDetails from 'container/Setting/Permissions/PermissionDetails';
import Symptoms from 'container/Setting/Symptoms/Symptoms';
import { Platform, StatusBar } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {
  checkNotificationPermission,
  requestNotificationPermission,
} from 'utils/pushNotification/pushNotification';
import UploadDocuments from 'container/UploadDocuments/UploadDocuments';
import DocumentListScreen from 'container/UploadDocuments/DocumentListScreen';
import WebViewWrapper from "components/WebView/WebViewWrapper";

import CreateABHAFlow from 'container/Abha/CreateABHAFlow';
import VerifyABHA from 'container/Abha/VerifyABHA';
import ABHACreationScreen from 'container/Abha/ABHACreationScreen';

export type ScreenNames = keyof ScreenParams;

export type RootStackParamList = {
  [K in ScreenNames]: ScreenParams[K];
};

export type StackNavigation = StackNavigationProp<RootStackParamList>;

const Stack = createStackNavigator<RootStackParamList>();

const RootStack = memo(() => {
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);
  const [userToken, setUserToken] = useState<string | null>(null);
  const {theme, toggleTheme, isDarkMode} = useTheme(); //for global theme toggle

  const navigation = useNavigation<StackNavigation>();
  useEffect(() => {
    (async () => {
      if (Platform.OS == 'android' && DeviceInfo.getApiLevelSync() >= 33) {
        return await requestNotificationPermission();
      }
    })();

    checkNotificationPermission();
  }, []);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await getItem('token');
        if (token) {
          setUserToken(token);
        } else {
        }
      } catch (error) {
        // console.log('Error: ' + error);
      }
    };
    checkToken();
    checkIfAlreadyOnboarded();
  }, []);

  useEffect(() => {
    return notifee.onForegroundEvent(({type, detail}) => {
      switch (type) {
        case EventType.PRESS:
          if (
            detail?.pressAction?.id &&
            detail?.pressAction?.id === Routes[detail.pressAction?.id]
          ) {
            navigation.navigate(detail?.pressAction?.id);
          }
          break;
      }
    });
  }, []);

  const checkIfAlreadyOnboarded = async () => {
    let onboarded = await getItem('onboarded');
    if (onboarded == 1) {
      // hide onboarding
      setShowOnboarding(false);
    } else {
      // show onboarding
      setShowOnboarding(true);
    }
  };

  const initialRouteName =
    showOnboarding === true ? 'OnBoarding' : userToken ? 'MainTab' : 'Login';

  if (showOnboarding == null && userToken == null) {
    return null;
  }

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={'transparent'}
      />
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
          transitionSpec: {
            open: {
              animation: 'timing',
              config: {duration: 100},
            },
            close: {
              animation: 'timing',
              config: {duration: 100},
            },
          },
        }}>
        <Stack.Screen
          name={'OnBoarding'}
          component={OnBoarding}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'MainTab'}
          component={MainTab}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'Login'}
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'SignUp'}
          component={SignUpPhone}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'SignUpBasicDetails'}
          component={SignUpBasicDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'HealthAssessmentScreen'}
          component={HealthAssessmentScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'LungTest'}
          component={LungTest}
          options={{headerShown: false}}
        />
        <Stack.Screen name={'BasicHealthList'} component={BasicHealthList} />
        <Stack.Screen
          name={'ReportResult'}
          component={ReportResult}
          //  options={{headerShown: false}}
        />
        <Stack.Screen
          name={'ShowReport'}
          component={ShowReport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'UploadDocuments'}
          component={UploadDocuments}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'DocumentsListScreen'}
          component={DocumentListScreen}
          options={{headerShown: false}}
        />
       
        <Stack.Screen
          name={'LungTestResult'}
          component={LungTestResult}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'HealthSummary'}
          component={HealthSummary}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'SignUpPersonalDetails'}
          component={SignUpPersonalDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'FamilyMembersAccount'}
          component={FamilyMembersAccount}
          options={{headerShown: false}}
        />
       
        <Stack.Screen
          name={'EditProfile'}
          component={EditUserProfile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'CancelAppointment'}
          component={CancelAppointment}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name={'CustomWebView'}
          component={CustomWebView}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'WebViewWrapper'}
          component={WebViewWrapper}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'UserProfile'}
          component={UserProfile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'Reports'}
          component={MyRecordType}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'Symptoms'}
          component={Symptoms}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'Feeds'}
          component={Feeds}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'FeedsDetails'}
          component={FeedsDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'VerifyOtp'}
          component={VerifyPhoneNumber}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'ViewReport'}
          component={ViewReport}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name={'NearestAtm'}
          component={NearestAtm}
          options={{headerShown: false}}
        />
        {/* <Stack.Screen
          options={{ headerShown: false }}
          name="ZegoUIKitPrebuiltCallWaitingScreen"
          component={ZegoUIKitPrebuiltCallWaitingScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="ZegoUIKitPrebuiltCallInCallScreen"
          component={ZegoUIKitPrebuiltCallInCallScreen}
        /> */}

        <Stack.Screen name={'AvailableDoctors'} component={AvailableDoctors} />
        <Stack.Screen
          name={'TeleConsultation'}
          component={TeleConsultation}
          options={{headerShown: false}}
        />
        <Stack.Screen name={'VideoCall'} component={VideoCall} />
        {/* <Stack.Screen name={"Chat"} component={Chat} /> */}
        {/* <Stack.Screen name={'DoctorPatientChat'} component={ChatScreen} /> */}

        <Stack.Screen
          name={'Notification'}
          component={NotificationItem}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'SelectVisitTime'}
          component={SelectVisitTime}
          options={{headerShown: false}}
        />

        <Stack.Screen name={'DeleteAccount'} component={DeleteAccount} />
        <Stack.Screen
          name={'HealthATMTestCategoryList'}
          component={HealthATMTestCategoryList}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'MedicalServiceDetails'}
          component={MedicalServiceDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'BookAppointmentDetail'}
          component={BookAppointmentDetail}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name={'BookAppointmentDetailReview'}
          component={BookAppointmentDetailReview}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'SelectAppointmentPackage'}
          component={AppointmentPackage}
        />
        {/* <Stack.Screen
            name="MessageListPage"  // Specify a page route for the message list page.
            component={MessageListPage}  // Fill in the imported message list component.
        /> */}
        <Stack.Screen
          name={'BookAppointmentSuccessfull'}
          component={BookAppointmentSuccessfull}
          options={{headerShown: false}}
        />


        <Stack.Screen
          name={'DoctorProfile'}
          component={DoctorProfile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'MultipleReportData'}
          component={MultipleReportData}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'AllReports'}
          component={AllReports}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'ParameterWiseReport'}
          component={ParameterWiseReport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'PrescriptionReports'}
          component={PrescriptionReport}
        />
        <Stack.Screen
          name={'PermissionScreen'}
          component={Permission}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'PermissionDetails'}
          component={PermissionDetails}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'UserTimeline'}
          component={UserTimeLine}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'AboutUs'}
          component={AboutUs}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'HelpAndSupport'}
          component={HelpAndSupport}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'PrivacyPolicy'}
          component={PrivacyPolicy}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'TermsAndConditions'}
          component={TermsAndConditions}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'OnlineConsult'}
          component={OnlineConsult}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'AppointmentDetails'}
          component={AppointmentDetails}
          options={{headerShown: false}}
        />
        {/* Abha Integration  */}
        
       
        <Stack.Screen
          name={'CreateABHAFlow'}
          component={CreateABHAFlow}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name={'VerifyABHA'}
          component={VerifyABHA}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name={'ABHACreationScreen'}
          component={ABHACreationScreen}
          options={{headerShown: false}}
        />

      </Stack.Navigator>
    </>
  );
});

export default RootStack;
