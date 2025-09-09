import AsyncStorage from '@react-native-async-storage/async-storage';
import {Colors} from 'configs';
import {SINGLE_USER_API} from 'configs/Const';

import {IMAGE} from 'images/Image';
import { currentUserType } from 'type/usersTypes';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {ThemeConfig} from 'vendor/themeConfig';
export interface CurrentUser {
  age: number;
  bmi: null;
  date_of_birth: Date;
  email: string;
  fingerprint: null;
  gender: string;
  has_free_test: boolean;
  height: null;
  id: number;
  is_primary: boolean;
  is_railway_employee: boolean;
  kiosk_id: string;
  mobile: string;
  name: string;
  photo_url: string;
  user_id?: string;
  profile_pic: string;
  qb_id: string;
  qb_login: string;
  qb_password: string;
  relationship: null;
  weight: null;
}
export const setItem = async (key: string, value: string) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {}
};

export const getItem = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    // console.log('Error retrieving value: ', error);
  }
};

export const getUserToken = async () => {
  try {
    const token = await getItem('token');
    return token;
  } catch (error) {
    // console.log("Error retrieving user token: ", error);
  }
};

export const setVendorTheme = async (vendorTheme: ThemeConfig) => {
  try {
    await AsyncStorage.setItem('vendorTheme', JSON.stringify(vendorTheme));
  } catch (error) {
    console.log('Error vendorTheme value: ', error);
  }
};

export const getVendorTheme = async (): Promise<ThemeConfig | null> => {
  try {
    const storedTheme = await AsyncStorage.getItem('vendorTheme');
    if (storedTheme) {
      return JSON.parse(storedTheme) as ThemeConfig;
    }
  } catch (error) {
    console.error(
      'Failed to retrieve or parse vendor theme from local storage:',
      error,
    );
  }
  let vendorConfig = {
    brandName: 'YoloHealth',
    id: 3,
    brandLogo: IMAGE.yolo,
    tagLine: 'Health Care Re-imagine',
    primaryColor: Colors.primary,
    secondaryColor: Colors.secondary,
  };

  return vendorConfig; // or return a default theme
};

export const removeItem = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    // console.log('Error deleting value: ', error);
  }
};

// Function to store the current user in AsyncStorage
export const storeCurrentUser = async (user:currentUserType) => {
  try {
    const userJSON = JSON.stringify(user);
    // Store the user data in AsyncStorage
    await AsyncStorage.setItem('currentUser', userJSON);
  } catch (error) {
    console.error('Error storing current user:', error);
  }
};

// Function to get the current user from AsyncStorage
export const getCurrentUser = async () => {
  try {
    // Get the current user data from AsyncStorage

    const currentUserJSON = await AsyncStorage.getItem('currentUser');

    if (currentUserJSON) {
      // Parse the JSON string to get the current user object
      const currentUser = JSON.parse(currentUserJSON);
      return currentUser;
    } else {
      // console.error('No current user data found in AsyncStorage');
      return null; // Return null if no current user data exists
    }
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const getMainUser = async () => {
  try {
    const response = await apiCallWithHeader(SINGLE_USER_API, 'POST');
    const result = response.data;

    if (result?.profile) {
      // Parse the JSON string to get the current user object
      const currentUser = result?.profile;
      return currentUser;
    } else {
      // console.error('No current user data found in AsyncStorage');
      return null; // Return null if no current user data exists
    }
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Function to remove the current user from AsyncStorage
export const removeCurrentUser = async () => {
  try {
    // Remove the current user data from AsyncStorage
    await AsyncStorage.removeItem('currentUser');
  } catch (error) {
    console.error('Error removing current user:', error);
  }
};

// Function to update the current user in AsyncStorage
export const updateCurrentUser = async (updatedUser: any) => {
  try {
    // Get the current user data from AsyncStorage
    const currentUserJSON = await AsyncStorage.getItem('currentUser');

    if (currentUserJSON) {
      const currentUser = JSON.parse(currentUserJSON);

      // Merge the updatedUser object with the current user data
      const newCurrentUser = {...currentUser, ...updatedUser};

      // Convert the updated user object to a JSON string
      const newCurrentUserJSON = JSON.stringify(newCurrentUser);

      // Store the updated user data in AsyncStorage
      await AsyncStorage.setItem('currentUser', newCurrentUserJSON);
    } else {
      console.error('No current user data found in AsyncStorage');
    }
  } catch (error) {
    console.error('Error updating current user:', error);
  }
};


export const setLocalItem = async (key: string, value: any) => {
  try {
    const valueJSON = JSON.stringify(value);
    await AsyncStorage.setItem(key, valueJSON);
  } catch (error) {
    console.error('Error storing value:', error);
  }
};

export const getLocalItem = async (key: string) => {
  try {
    const valueJSON = await AsyncStorage.getItem(key);
    return valueJSON ? JSON.parse(valueJSON) : null;
  } catch (error) {
    console.error('Error retrieving value:', error);
    return null;
  }
};