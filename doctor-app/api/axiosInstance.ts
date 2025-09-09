// import axios from 'axios';
// import { getToken } from '../utils/storage';
// export const baseURL = 'https://hms.yolohealth.in/api/v1/doctor-app'
// // export const baseURL = 'https://system.healthatm.com/api/v1/doctor-app'

// const axiosInstance = axios.create({
//   baseURL: baseURL, 
// });

// axiosInstance.interceptors.request.use(async (config) => {
//   const token = await getToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default axiosInstance;

import { clearAuth, getToken } from "@/utils/storage";
import axios from "axios";
import { router } from "expo-router";
import { ToastAndroid } from "react-native";

export const baseURL = "https://system.healthatm.com/api/v1/doctor-app";
// export const baseURL = 'https://hms.yolohealth.in/api/v1/doctor-app';

const axiosInstance = axios.create({ baseURL });

axiosInstance.interceptors.request.use(async (config) => {
  const token = await getToken();
  // console.log("Token-------",token)
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log("error.response",error.response)
    if (error.response && error.response.status === 401) {
      await clearAuth();
      ToastAndroid.show('Token has been expired', ToastAndroid.SHORT);
      // Redirect to login
      router.replace("/login");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

