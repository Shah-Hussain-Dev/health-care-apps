import { startUpdateFlow, UpdateFlow } from "@gurukumparan/react-native-android-inapp-updates";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import MiniLoader from "components/Loader/MiniLoader";
import { StackNavigation } from "navigation";
import React, { memo, useState } from "react";
import { Linking, Platform, ScrollView, View } from "react-native";
import { getVersion } from "react-native-device-info";
import { renderAppointments } from "./AllConsultations";
import { TabScreenProps } from "./type";

const UpcomingScreen: React.FC<TabScreenProps> = ({
    allAppointments,
    loading,
  
  }) => {
    const [userName,setUserName] =  useState("");
    const  getBottomTabBarHeight = useBottomTabBarHeight();
    const {navigate}= useNavigation<StackNavigation>()
    const bottomOffsets = Math.floor(getBottomTabBarHeight)+ 20;
  
    const appVersion = getVersion()
   const checkForUpdate =async ()=>{
    try {
      const result = await startUpdateFlow(UpdateFlow.FLEXIBLE);
  } catch (e) {
      console.log('error:', e);
  }
    // const inAppUpdates = new SpInAppUpdates(
    //   true // isDebug
    // );
    // // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
    // inAppUpdates.checkNeedsUpdate({curVersion:"1.4"}).then((result) => {
    //   if (result.shouldUpdate) {
    //     let updateOptions: StartUpdateOptions = {};
    //     if (Platform.OS === 'android') {
    //       // android only, on iOS the user will be promped to go to your app store page
    //       updateOptions = {
    //         updateType: IAUUpdateKind.FLEXIBLE,
    //       };
    //     }
    //     inAppUpdates.startUpdate(updateOptions); // https://github.com/SudoPlz/sp-react-native-in-app-updates/blob/master/src/types.ts#L78
    //   }
    // });
   }
    
    // Handle deep link navigation
    Linking.addEventListener('url', ({ url }) => {
      const route = url.replace(/.*?:\/\//g, '');
      if (route === 'home') {
        // Navigate to the Home tab
        navigate('Home');
      }
    });
    
    // For iOS, handle deep linking when the app is opened from a background state
    if (Platform.OS === 'ios') {
      Linking.getInitialURL().then((url) => {
        if (url) {
          const route = url.replace(/.*?:\/\//g, '');
          if (route === 'home') {
            // Navigate to the Home tab
            navigate("Home");
          }
        }
      });
    }

  
    return (
      <ScrollView showsVerticalScrollIndicator scrollEventThrottle={16} contentContainerStyle={{paddingBottom:bottomOffsets}} >
        
        <View className="w-[100%] items-center self-center">
          {loading ? (
            <MiniLoader />
          ) : (
           <View  >
            {renderAppointments('upcoming', allAppointments)}
           </View> 
          )}
        </View>
      </ScrollView>
    );
  };
  export default memo(UpcomingScreen)