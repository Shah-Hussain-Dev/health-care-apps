import axios from 'axios';
import { getUserToken } from 'utils/localStorage/asynStorage';
import { BASIC_CHECK_UP_REPORT, GET_HEALTH_ASSESSMENT_VITALS, NEAREST_CENTER_LIST_API, SINGLE_USER_API } from 'configs/Const';

const getAuthHeaders = async () => {
  const token = await getUserToken();
  return {
    Authorization: `Bearer ${token}`,
  };
};

export const healthService = {
  getHealthAssessment: async () => {
    const headers = await getAuthHeaders();
    const response = await axios.get(GET_HEALTH_ASSESSMENT_VITALS, { headers });
    return response.data;
  },

  getReportData: async (payload: { profile_id: string; date?: string }) => {
    const headers = await getAuthHeaders();
    const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, { headers });
    return response.data;
  },

  getUser: async () => {
    const response = await axios.post(SINGLE_USER_API);
    return response.data;
  },

  getNearestCenters: async (latitude: number, longitude: number) => {
    const formData = new FormData();
    formData.append('lat', latitude);
    formData.append('long', longitude);
    formData.append('radius', 10);

    const response = await axios.post(NEAREST_CENTER_LIST_API, formData, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

