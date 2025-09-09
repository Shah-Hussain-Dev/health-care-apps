// import React, {useCallback, useEffect, useRef} from 'react';

// import {JitsiMeeting} from '@jitsi/react-native-sdk';

// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import { BackHandler } from 'react-native';


// interface MeetingProps {
//   route: any;
// }

// const TeleConsultation = ( { route }: MeetingProps ) => {
//   const jitsiMeeting = useRef(null);
//   const navigation = useNavigation();

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
//     return () => backHandler.remove()
//   }, [])

//   const { room } = route.params;  
//   const onReadyToClose = useCallback(() => {
//     // @ts-ignore
//     navigation.navigate('Home');
//     // @ts-ignore
//     jitsiMeeting.current.close();
//   }, [navigation]);

//   const onEndpointMessageReceived = useCallback(() => {
//       console.log('You got a message!');
//   }, []);

//   const eventListeners = {
//         onReadyToClose,
//         onEndpointMessageReceived
//   };

//   return (
//       // @ts-ignore
//       <JitsiMeeting
//           config = {{
//             hideConferenceTimer: true,
          
//               // whiteboard: {
//               //     enabled: true,
//               //     collabServerBaseUrl: "https://meet.jit.si/",
//               // },
//           }}
//           eventListeners = { eventListeners as any }
//           flags = {{
//               "audioMute.enabled": true,
//               "ios.screensharing.enabled": true,
//               "fullscreen.enabled": false,
//               "audioOnly.enabled": false,
//               "android.screensharing.enabled": true,
//               "pip.enabled": true,
//               "pip-while-screen-sharing.enabled": true,
//               "conference-timer.enabled": true,
//               "close-captions.enabled": false,
//               "toolbox.enabled": true,
//           }}
//           ref = { jitsiMeeting }
//           style = {{ flex: 1 }}
//           room = {room}
//           serverURL = { "https://meet.healthatm.com/" } />
//   );
// };

// export default TeleConsultation;

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Props = {}

const TeleConsultation = (props: Props) => {
  return (
    <View>
      <Text>TeleConsultation</Text>
    </View>
  )
}

export default TeleConsultation

const styles = StyleSheet.create({})