import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { healthService } from 'services/api/healthService';
import { showNotification } from 'utils/toastNotification/notifications';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';

export const useHealth = () => {
  const queryClient = useQueryClient();
  const location = useSelector((state: RootState) => state.userLocation);
  const profileData = useSelector((state: RootState) => state.currentUser.currentUser);

  const { data: assessmentData, isLoading: isAssessmentLoading } = useQuery({
    queryKey: ['healthAssessment'],
    queryFn: healthService.getHealthAssessment,
    onError: (error: any) => {
      showNotification('error', 'Error', error?.message || 'Failed to fetch health assessment');
    },
  });

  const { data: reportData, isLoading: isReportLoading } = useQuery({
    queryKey: ['healthReport'],
    queryFn: () => healthService.getReportData({ profile_id: profileData?.profile_id }),
    enabled: !!profileData?.profile_id,
    onError: (error: any) => {
      showNotification('error', 'Error', error?.message || 'Failed to fetch health report');
    },
  });

  const { data: userData, isLoading: isUserLoading } = useQuery({
    queryKey: ['userData'],
    queryFn: healthService.getUser,
    onError: (error: any) => {
      showNotification('error', 'Error', error?.message || 'Failed to fetch user data');
    },
  });

  const { data: nearestCenters, isLoading: isCentersLoading } = useQuery({
    queryKey: ['nearestCenters', location?.latitude, location?.longitude],
    queryFn: () => healthService.getNearestCenters(location?.latitude, location?.longitude),
    enabled: !!(location?.latitude && location?.longitude),
    onError: (error: any) => {
      showNotification('error', 'Error', error?.message || 'Failed to fetch nearest centers');
    },
  });

  return {
    assessmentData: assessmentData?.data,
    reportData: reportData?.report?.[0],
    userData: userData?.profile,
    nearestCenters: nearestCenters?.data?.slice(0, 8),
    isLoading: isAssessmentLoading || isReportLoading || isUserLoading || isCentersLoading,
  };
};