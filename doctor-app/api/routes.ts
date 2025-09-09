
import { baseURL } from "./axiosInstance";

export const API_ROUTES = {
  LOGIN: `${baseURL}/login`,
  VERIFY :`${baseURL}/verify_otp`,
  PROFILE : `${baseURL}/profiles`,
  UPDATEPROFILE: `${baseURL}/updateProfile`,
  DASHBOARD : `${baseURL}/dashboard`,
  SLOTS: `${baseURL}/doctor-available-slots`,
  TODAYSCHEDULE : `${baseURL}/todays-engagement`,
  APPOINTMENT : `${baseURL}/appointment-list`,
  PRESCRIPTIONLIST: `${baseURL}/prescription-list`,
  PATIENTREPORTS: `${baseURL}/patient-reports`,
  VITALS: `${baseURL}/single_basic_checkup`,
  MEDICINES: `${baseURL}/medicine-list`,
  ALLERGYS: `${baseURL}/allergy-list`,
  SCHEDULELIST: `${baseURL}/schedule-list`,
  SCHEDULEUPDATE: `${baseURL}/update-doctor-schedule`,
  ADDPRISCRIPTION: `${baseURL}/store-prescriptions`,
  CHAT:`${baseURL}/store-chats-message`,
  CHATHISTORY:`${baseURL}/chat-history`,
  RECORDCALL: `${baseURL}/start-call-end-call`,
  LOGOUT: `${baseURL}/logout`,


  // Add more endpoints here
};
