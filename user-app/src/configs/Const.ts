// import { BASE_URL } from './Const';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {Dimensions} from 'react-native';
import {version} from '../../package.json';
import {ICON} from 'images/Icon';
import {IMAGE} from 'images/Image';
import Colors from './Colors';
import { APP_CONFIG } from 'utils/env/config';

const Constants = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
  FONTS_APP: 'Poppins',
};

export const smoothShadow = {
  shadowColor: 'rgba(0, 0, 0, 0.6)',
  shadowOffset: {
    width: 0,
    height: 13,
  },
  shadowOpacity: 0.55,
  shadowRadius: 14.86,
  elevation: 18,
};
export default Constants;

export const width = Dimensions.get('window').width;
export const height = Dimensions.get('window').height;
export const HEADER_HEIGHT = 108 - getStatusBarHeight();

export enum ConsultsType {
  LiveChat = 'LiveChat',
  Message = 'Message',
  VoiceCall = 'VoiceCall',
  Appointment = 'Appointment',
  VideoCall = 'VideoCall',
}
export const customStyles = {
  borderRadiusNormal:10,
  borderRadiusLayout:25
}
export enum ConsultsStatus {
  stillInProgress = 1,
  accepted = 2,
  unConFirmed = 3,
  completed = 4,
  canceled = 5,
}



export function generateRandomId() {
  const timestamp = new Date().getTime(); // Get current timestamp
  const randomNumber = Math.floor(Math.random() * 1000000); // Generate a random number
  const randomId = `${timestamp}_${randomNumber}`; // Combine timestamp and random number
  return randomId;
}

// Banner Images Data
export const bannerImages = [
  IMAGE.banner1,
  IMAGE.banner2,
  IMAGE.banner3,
  IMAGE.banner4,
];

// export const BASE_URL:string = "https://hms.yolohealth.in/api";
// with v1 api list

export const GOOGLE_MAP_API_KEY = 'AIzaSyBlQWQorcsM6UNRANCvUF11LyGdFexBNEA';
// export const GOOGLE_MAP_API_KEY = process.env.GOOGLE_MAP_API_KEY as string;
export const BASE_URL: string = APP_CONFIG.API_URL; //production URL
export const ABHA_BASE_URL: string = APP_CONFIG.ABHA_API_URL;
// export const BASE_URL: string = 'https://system.healthatm.com/api/v1/user-app'; //production URL
// export const BASE_URL: string = 'https://hms.yolohealth.in/api/v1/user-app'; //Staging URL
  console.log("BASE_URL",BASE_URL)
// kiosk id
export const Kiosk_Id: string = 'TESTLKO001';

// Login API
export const LOGIN_API: string = `${BASE_URL}/login`;
export const LOGIN_OUT_API: string = `${BASE_URL}/logout`;
export const LOGIN_VERIFY_OTP_API: string = `${BASE_URL}/verify_otp`;
// Register API
export const REGISTER_API: string = `${BASE_URL}/register`;
export const REGISTER_SEND_OTP_API: string = `${BASE_URL}/register-send-otp`;
export const REGISTER_VERIFY_OTP_API: string = `${BASE_URL}/register-verify-otp`;
export const CHECK_NUMBER_EXIST_API: string = `${BASE_URL}/phone`;
export const NEAREST_CENTER_LIST_API: string = `${BASE_URL}/getAllNearestAtm`;
export const CHECK_EMAIL_EXIST_API: string = `${BASE_URL}/email`;
export const CREATE_APPOINTMENT: string = `${BASE_URL}/patients/create_appointment`;
export const ALL_USER_PROFILES_API: string = `${BASE_URL}/profiles`;
export const PATIENT_REPORT_API: string = `${BASE_URL}/patients_reports`;
export const DOCTOR_LIST: string = `${BASE_URL}/patients/doctors`;
export const DOCTOR_SLOTS: string = `${BASE_URL}/patients/bookingSlots`;
export const PATIENT_APPOINTMENTS: string = `${BASE_URL}/patients/appointments`;
export const UPDATE_PROFILE: string = `${BASE_URL}/updateProfile`;
export const UPDATE_MEMBER_PROFILE: string = `${BASE_URL}/update-member-profile`;
// export const LATEST_HEALTH_REPORT: string = `${BASE_URL}/latest-three-report`;
export const ADD_PROFILE: string = `${BASE_URL}/profiles/add-member`;
export const USER_TIMELINE: string = `${BASE_URL}/user_timeline`;
export const DOCTOR_SPECIALITY: string = `${BASE_URL}/doctor-speciality`;
export const MEDICAL_SERVICES: string = `${BASE_URL}/medical_list`;
export const HEALTH_INTEREST_TAGS: string = `${BASE_URL}/tags`;
export const APP_SETTING: string = `${BASE_URL}/app-setting`;

// Health Reports
export const BASIC_CHECK_UP_REPORT:string = `${BASE_URL}/reports/single_basic_checkup`;
export const LATEST_HEALTH_REPORT:string = `${BASE_URL}/latest-patient-report`;
export const BANNER_IMAGES:string = `${BASE_URL}/banners`;
export const ADD_LUNG_SCORE:string = `${BASE_URL}/lung-test`;
export const GET_LUNG_SCORE:string = `${BASE_URL}/get-lung-test`;

export const UPLOAD_REPORTS: string = `upload-reports`;
export const UPLOADED_REPORTS_LIST: string = `upload-reports-list`;



// Nutrition api
export const CREATE_NUTRITION_LOG: string = `${BASE_URL}/save-nutrition-log`;
export const GET_NUTRITION_LOG: string = `${BASE_URL}/get-nutrition-log`;

export const SINGLE_USER_API: string = `user_profile`;
export const ADD_HEALTH_INTEREST: string = `${BASE_URL}/create-health-interests-mapping`;
export const GET_USER_HEALTH_INTEREST: string = `${BASE_URL}/get-health-interests-mappings`;

export const FAQ_API_URL: string = `${BASE_URL}/kiosk/faqs`;
export const DELETE_USER_ACCOUNT: string = `${BASE_URL}/delete-user`;
export const PARAMETER_RANGES: string = `${BASE_URL}/reports/parameter-range`;
export const PARAMETER_RECOMMENDATIONS: string = `${BASE_URL}/reports/recommendation`;

// Heath Assessment API's
export const HEALTH_ASSESSMENT_QUESTIONS_LIST: string = `${BASE_URL}/healthassessmentquestion`;
export const HEALTH_ASSESSMENT_SUBMIT: string = `${BASE_URL}/health_assessment`;
export const GET_HEALTH_ASSESSMENT: string = `${BASE_URL}/getHealthAssessment`;
export const GET_HEALTH_ASSESSMENT_VITALS: string = `${BASE_URL}/getHealthMatrix`;




