import { useQuery } from '@tanstack/react-query';
import { apiCallWithHeader } from 'utils/api/apiCall';
import { SINGLE_USER_API } from 'configs/Const';

const fetchUserProfile = async () => {
  const response = await apiCallWithHeader(SINGLE_USER_API, 'POST');
  return response.data?.profile;
};

export const useUserProfile = () => {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchUserProfile,
      refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });
};