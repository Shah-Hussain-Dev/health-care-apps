import {useQuery} from '@tanstack/react-query';
import {fetchNearestCenters, HealthCenter} from '../services/nearestAtmService';
import {getItem} from 'utils/localStorage/asynStorage';
import {useUserLocation} from 'redux/hooks/useUserLocation';
import {useCallback} from 'react';

export const useNearestCentersQuery = (
  radius: number | string = 10,
  enabled = true,
) => {
  const userLocation = useUserLocation();

  const queryFn = useCallback(async () => {
    const token = await getItem('token');
    const location = await getItem('location');
    const parsedLocation = location ? JSON.parse(location) : null;
    if (!token || !parsedLocation) throw new Error('Missing token or location');
    return fetchNearestCenters(
      token,
      parsedLocation,
      radius === 'All' ? 10 : Number(radius),
    );
  }, [radius]);

  return useQuery<HealthCenter[]>({
    queryKey: ['nearestCenters', radius, userLocation],
    queryFn,
    enabled: enabled && !!userLocation,
  });
};
