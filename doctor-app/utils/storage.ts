import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveToken = async (token: string) => {
  await AsyncStorage.setItem('token', token);
};

export const getToken = async () => {
  return await AsyncStorage.getItem('token');
};

export const saveUser = async (user: object) => {
  await AsyncStorage.setItem('user', JSON.stringify(user));
};


export const saveOnboarding = async (onboarding: number) => {
  await AsyncStorage.setItem('onboarding', JSON.stringify(onboarding));
};

export const getOnboarding = async () => {
  const onboarding = await AsyncStorage.getItem('onboarding');
  return onboarding ? JSON.parse(onboarding) : null;
};

export const getUser = async () => {
  const user = await AsyncStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const clearStorage = async () => {
  await AsyncStorage.clear();
};

export const clearAuth = async () => {
  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');

}
