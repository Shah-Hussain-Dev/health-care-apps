import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { removeItem, setItem } from 'utils/localStorage/asynStorage';

const checkPermission = async (permission: string): Promise<string> => {
  try {
    const granted = await PermissionsAndroid.request(permission);
    return granted === PermissionsAndroid.RESULTS.GRANTED
      ? PermissionsAndroid.RESULTS.GRANTED
      : PermissionsAndroid.RESULTS.DENIED;
  } catch (error) {
    console.error(`Error checking ${permission} permission:`, error);
    return PermissionsAndroid.RESULTS.DENIED;
  }
};

export const checkAllPermissions = async (): Promise<{ [key: string]: string }> => {
  const permissions: string[] = Platform.select<string[]>({
    ios: [
      'camera',
      'location',
      'microphone',
      // Add more iOS permissions as needed
    ],
    android: [
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      // Add more Android permissions as needed
    ],
  }).flat();

  const results: { [key: string]: string } = {};

  try {
    for (const permission of permissions) {
      const status = await checkPermission(permission);
      results[permission] = status;
      
      if (status === PermissionsAndroid.RESULTS.GRANTED) {
        
        // Save the location permission status in local storage
        if (permission === PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION) {
          await setItem('locationPermission', 'granted');
        }
      } else {
      
        // await removeItem('locationPermission');
      }
    }

    return results;
  } catch (error) {
    // console.error('Error checking permissions:', error);
    return {};
  }
};
