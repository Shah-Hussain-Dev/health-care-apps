import axios from 'axios';
import { NEAREST_CENTER_LIST_API } from 'configs/Const';

export interface HealthCenter {
  address?: string;
  block?: string;
  city_name?: {name?: string};
  state_name?: {name?: string};
  distance?: number;
}

export const fetchNearestCenters = async (
  token: string,
  location: {latitude: number; longitude: number},
  radius: number = 10,
): Promise<HealthCenter[]> => {
  const formData = new FormData();
  formData.append('lat', location.latitude);
  formData.append('long', location.longitude);
  formData.append('radius', radius);

  const response = await axios.post(
    NEAREST_CENTER_LIST_API,
    formData,
    {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data',
        Authorization: `${token}`,
      },
    },
  );
  if (response.data?.status) {
    return response.data.data;
  }
  return [];
};
