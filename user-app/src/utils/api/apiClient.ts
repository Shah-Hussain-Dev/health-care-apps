import axios from "axios";
import { ABHA_BASE_URL } from "configs/Const";
import { getItem } from "utils/localStorage/asynStorage";


// Create Axios instance
const apiClient = axios.create({
  baseURL: ABHA_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ✅ Add request interceptor (e.g., attach token)
apiClient.interceptors.request.use(
  async (config) => {
    // Example: get token from async storage or redux
    // const token = await AsyncStorage.getItem("token");
    const token = await getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Add response interceptor (handle errors globally)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
