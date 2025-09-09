import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setLocation } from 'redux/reducers/userLocationSlice';
import { RootState } from 'redux/store/store';
import Geolocation from 'react-native-geolocation-service';
import { GOOGLE_MAP_API_KEY } from 'configs/Const';
// Other imports...

export const useUserLocation = () => {
  const dispatch = useDispatch();
  const location = useSelector((state: RootState) => state.userLocation);

  const getCurrentLocation = useCallback(async (): Promise<void> => {
    try {
      const position = await new Promise((resolve, reject): void => {
        Geolocation.getCurrentPosition(
          position => resolve(position),
          error => reject(error),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      });

      if (!position) {
        Alert.alert('Location Error', 'Please enable location services.');
        return;
      }

      const { latitude, longitude } = position.coords;
      Geocoder.init(GOOGLE_MAP_API_KEY);

      const json = await Geocoder.from(latitude, longitude);

      if (!json.results || json.results.length === 0) {
        Alert.alert('Location Error', 'Address not found');
        throw new Error('Address not found');
      }

      const address = json.results[0].formatted_address;
      const locationData = { latitude, longitude, address };
 
      // Dispatch to Redux
      dispatch(setLocation(locationData));

      // Store in AsyncStorage
      await AsyncStorage.setItem('userLocation', JSON.stringify(locationData));
    } catch (error) {
      // Handle error
    }
  }, [dispatch]);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      const storedLocation = await AsyncStorage.getItem('userLocation');
      if (storedLocation) {
        // Update Redux with stored location
        dispatch(setLocation(JSON.parse(storedLocation)));
      } else {
        // Fetch and store location if not present
        await getCurrentLocation();
      }
    };
    fetchData();
  }, [getCurrentLocation, dispatch]);

  return location;
};
