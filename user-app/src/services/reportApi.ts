import {useQuery} from '@tanstack/react-query';
import axios from 'axios';
import { BASIC_CHECK_UP_REPORT } from 'configs/Const';
import {apiCallWithHeader} from 'utils/api/apiCall';
import { getUserToken } from 'utils/localStorage/asynStorage';

export const useAllReportsQuery = (profileId: string | number | undefined) => {
  return useQuery({
    queryKey: ['allReports', profileId],
    queryFn: async () => {
      const payload = {patient_id: profileId};
      const response = await apiCallWithHeader(
        'patients/reports',
        'POST',
        payload,
      );
      if (response?.status) {
        return response.data;
      } else {
        return [];
      }
    },
    enabled: !!profileId,
  });
};


export const latestHealthReport = async () => {
  // const payload = {patient_id: profileId};
  const response = await apiCallWithHeader("latest-three-report", "GET");

  if (response?.status) {
    return response.data.data; 
  } else {
    return [];
  }
};

export const useLatestHealthReportQuery = () => {
  return useQuery({
    queryKey: ['latestHealthReport'],
    queryFn: () => latestHealthReport(),
  });
};


// Custom hook for fetching report data using TanStack Query
export const useReportData = (profileId: number | undefined, reportDate:string | undefined) => {
  return useQuery({
    queryKey: ['reportData', profileId, reportDate],
    queryFn: async () => {
      const payload = {
        profile_id: profileId,
        date: reportDate,
      };
      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // console.log('Response from report data===========================:', response.data);
      const result = response.data;
      if (!result.status) {
        throw new Error(result?.message || 'Failed to fetch report');
      }
      if (result.status) {
        return result?.data?.report[0];
      }
      return null;
    },
    enabled: !!profileId,
  });
};