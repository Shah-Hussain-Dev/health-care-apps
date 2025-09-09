import 'react-native-gesture-handler';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import RootStack, { StackNavigation } from 'navigation';
import ModalDisconnect from 'components/ModalDisconnect';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import {Alert, Appearance, Linking, StatusBar, View} from 'react-native';

import SplashScreen from 'react-native-splash-screen';
import NetInfo from '@react-native-community/netinfo';

import { Provider } from 'react-redux';
import { store } from 'redux/store/store';
import { APP_SETTING } from 'configs/Const';
import axios from 'axios';
import messaging from '@react-native-firebase/messaging'
import { getVersion } from 'react-native-device-info';
import { ActivityIndicator } from 'react-native-paper';
import notifee, { EventType } from '@notifee/react-native';
import { ThemeProvider, useTheme } from 'configs/theme/ThemeProvider';
import { getStoredLanguage } from 'i18n/i18n';
const queryClient = new QueryClient();
export default function App(): React.JSX.Element{
  const [isConnected, setIsConnected] = useState<boolean | null >(true);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState<boolean>(false);

  const [appUpdate, setAppUpdate] = useState<boolean>(false);
  // const navigation = useNavigation<StackNavigation>();
  const isDisconnect = false;
  const [colorScheme, setColorScheme] = useState(Appearance.getColorScheme());

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setColorScheme(colorScheme);
    });

    return () => subscription.remove();
  }, []);
  useEffect(() => {
    getStoredLanguage();
  }, []);
  

  useEffect(
    useCallback(() => {
      const getAppUpdateSettings =async ()=>{
        try {
          const appVersion = getVersion()
          const response = await axios.get(APP_SETTING);
          const result = response.data;
          const data = result.data[0];
          if(result?.status){
           if(data?.force_update_required){
            if(appVersion !== data?.force_update_current_version){
              // setIsUpdateAvailable(true);
              setIsUpdateAvailable(true);
            }else{
              setIsUpdateAvailable(false);
            }
           }
          }
          
        } catch (error) {
          // console.log("Error getting app update settings", error);
          console.log("error getAppUpdateSettings",error?.response?.data)
        }
      }
      getAppUpdateSettings()
    }, [])
  );
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, [isConnected]);

// useEffect(()=>{
//   (async()=>{
//     try {
//       const token = await messaging().getToken();
//       console.log(" firebase token: " + token)
//     } catch (error) {
      
//     }
//   })();
// },[])

// useEffect(() => {
//   const unsubscribe = messaging().onMessage(async remoteMessage => {
//     // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
//     console.log("A new FCM message arrived!");
//   });


//   messaging().onNotificationOpenedApp(async remoteMessage => {
//     // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
//   navigate("AllConsultations");
//   });

//   return unsubscribe;
// }, []);

// Register background handler
// messaging().setBackgroundMessageHandler(async remoteMessage => {
//   console.log('Message handled in the background!', remoteMessage);
// });


  useEffect(() => {
    SplashScreen.hide(); //hides the splash screen on app load.
  }, []);
 
 
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
      <Provider store={store}>
          <NavigationContainer > 
            <RootStack />
          </NavigationContainer>
        
        {!isConnected ? <ModalDisconnect name='no-internet' /> : null}
        {isUpdateAvailable ? <ModalDisconnect name='app-update' /> :null}
      </Provider>

      </ThemeProvider>
    </QueryClientProvider>
  );
}
