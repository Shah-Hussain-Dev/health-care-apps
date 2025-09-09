import Notifee, { AuthorizationStatus , EventType} from '@notifee/react-native';
import React from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

export async function checkNotificationPermission() {
    const settings = await Notifee.getNotificationSettings();
  
    if (settings.authorizationStatus == AuthorizationStatus.AUTHORIZED) {
      // console.log('Notification permissions has been authorized');
    } else if (settings.authorizationStatus == AuthorizationStatus.DENIED) {
      // console.log('Notification permissions has been denied');
    }
  }

  export const requestNotificationPermission = async () => {
    if(Platform.OS =="android"){
       try {
        const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
        return result;
       } catch (error) {
        // console.log("Error requesting", error);
       }
    }
  };
 
type PushNotificationType={
    title?: string | undefined,
    body?: string | undefined,
    data?:any | undefined,
    id?:string | undefined,
}

// Notifee.registerForegroundService((notification) => {
//   return new Promise(resolve => {    
    
//     Notifee.onForegroundEvent(({ type, detail }) => { 
//       console.log(notification);      
//       if (type === EventType.ACTION_PRESS && detail.pressAction.id === 'stopnotification') {
//         console.log(type,detail)
//         return resolve();
//       }
//     });

//   });
// });  
export const onDisplayNotification =async ({title,body,data,id}:PushNotificationType)=> {
    await Notifee.requestPermission();
  
    const channelId = await Notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
      sound:"notification_tone"
    });
  
    // Add a unique notification ID
    const notificationId = Math.random().toString(36).substring(7);
  
    // Define the deep link URL
    const deepLinkUrl = 'myapp://home';
  
    await Notifee.displayNotification({
      title: title,
      body: body,
      data:data,
      android: {
        sound:"notification_tone",
        // asForegroundService:true,
        smallIcon: 'ic_launcher_round',
        timestamp: Date.now(), // 8 minutes ago
        showTimestamp: true,
        channelId,
        pressAction: {
          id: id, // Unique action ID
        },
      },
      ios: {
        pressAction: {
          id: id, // Unique action ID
        },
      },
      id: id, // Assign the notification ID
    });
  }