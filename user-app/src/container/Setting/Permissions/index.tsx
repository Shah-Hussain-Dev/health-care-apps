import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { CustomText } from 'components/Text/CustomText';
import { BorderRadius, Colors } from 'configs';
import { useTheme } from 'configs/theme/ThemeProvider';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';
import React, { useState } from 'react';
import {
  BackHandler,
  ImageBackground,
  PermissionsAndroid,
  Pressable,
  ScrollView,
  ToastAndroid,
  View
} from 'react-native';
import { ChevronDownIcon, ChevronUpIcon } from 'react-native-heroicons/solid';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import Microphone from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/Ionicons';
import { setItem } from 'utils/localStorage/asynStorage';
const data = [
  {
    id: 1,
    name: 'Camera',
    icon: <Icon name="camera" size={23} color={Colors.DodgerBlue} />,
    items: [
      {
        title: 'Why do we need access to your camera?',
        description:
          'Our mobile app for teleconsultation is designed to provide you with a seamless and interactive healthcare experience. The camera permission is essential for two primary purposes.',
      },
      {
        title: 'Video Consultations:',
        description:
          "To facilitate real-time video consultations with healthcare professionals, the app requires access to your device's camera. This ensures that you can engage in face-to-face consultations, allowing healthcare providers to visually assess your condition, offer accurate advice, and address your concerns effectively.",
      },
    ],
  },
  {
    id: 2,
    name: 'Location',
    icon: (
      <Icon name="location-sharp" size={23} color={Colors.RedNeonFuchsia} />
    ),
    items: [
      {
        title: 'Why do we need your location?',
        description:
          "To enhance your experience and provide you with the best possible service, our mobile app requires access to your device's location. Specifically, we need to determine your current location to help you find the nearest YOLO Health ATM center effortlessly.",
      },
      {
        title: 'How we use your location:',
        description:
          'Locate Nearest YOLO Health ATM Center: With your permission, we can identify your current location and display the nearest YOLO Health ATM center on the map. This feature ensures that you have easy access to health services whenever you need them. \nOptimized Route Planning: To help you reach the YOLO Health ATM center quickly and efficiently, we use your location data to generate optimized routes. This ensures a seamless experience as you navigate to the selected center.',
      },
    ],
  },
  {
    id: 3,
    name: 'Microphone',
    icon: (
      <Microphone name="microphone" size={23} color={Colors.MediumTurquoise} />
    ),
    items: [
      {
        title: 'Why does we need access to your microphone?',
        description:
          "YoloHealth requires access to your device's microphone to enable high-quality audio communication during teleconsultation sessions. This permission is crucial for ensuring a seamless and effective experience between healthcare professionals and users.",
      },
      {
        title: 'Key Features and Functions:',
        description:
          "Audio Consultations: The microphone access allows you to engage in real-time audio conversations with healthcare professionals, facilitating effective communication for medical consultations.\nEnhanced User Experience: By utilizing your device's microphone, [Your App Name] ensures that you can clearly articulate your concerns, symptoms, and questions to the healthcare provider, leading to a more comprehensive and personalized consultation.",
      },
    ],
  },
  {
    id: 4,
    name: 'Storage',
    icon: <Microphone name="folder" size={23} color={Colors.PinkOrange} />,
    items: [
      {
        title: 'Why do we need this permission?',
        description:
          "Our mobile app requires access to your device's storage to enable the secure download and storage of your health reports and prescriptions. This permission allows us to save these important documents locally on your device, providing you with convenient and immediate access whenever you need them.",
      },
      {
        title: 'How will we use this permission?',
        description:
          'Download Health Reports: Granting storage permission allows us to download and store your health reports seamlessly on your device. This ensures that you can review and share your medical information effortlessly. \nSave Prescriptions: With storage access, your electronic prescriptions can be securely saved on your device. This facilitates easy retrieval, allowing you to show or share them with healthcare providers, pharmacies, or for personal reference.',
      },
    ],
  },
];

const Permission = () => {
  const navigation= useNavigation<StackNavigation>();
  // const {navigate} = useNavigation<StackNavigation>();
  // const [theme] = useLoadTheme();
  const route = useRoute<{ key: string; name: string; params: { from?: string } }>();
  const {theme,isDarkMode} = useTheme();
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {},
  );
  const [clickedPermissions, setClickedPermissions] = useState<number>(0);
  const totalPermissions = data.length;

  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        const currentRouteName: string = route.name;
        const currentRoute: string[] = navigation.getState().routeNames;
        if (currentRoute.includes(currentRouteName)) {
          // Custom behavior for the Home screen
          return true;
        } else {
          // Default behavior for other screens
          return false;
        }
      };
      // Add the back button listener only when the Home screen is focused
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButton,
      );

      // Remove the back button listener when leaving the Home screen
      return () => backHandler.remove();
    }, [navigation]),
  );
  const requestPermission = async (permission: string) => {
    try {
      const permissionName = permission.split('.').pop(); // Extracts 'RECORD_AUDIO' from 'android.permission.RECORD_AUDIO'
      const permissionKey = `permission-${permissionName}`;
      const granted = await PermissionsAndroid.request(permission);
  
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        ToastAndroid.show(`Permission denied`, ToastAndroid.SHORT);
        setItem(permissionKey, "0");
      } else {
        ToastAndroid.show(`Permission granted`, ToastAndroid.SHORT);
        setItem(permissionKey, "1");
      }
      setClickedPermissions(prev => prev + 1);
    } catch (error) {
      console.error('Error requesting permission:', error);
    }
  };

  const requestPermissions = async () => {
    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ];

      for (const permission of permissions) {
        const granted = await PermissionsAndroid.request(permission);

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setItem("permissions", "0");
          // console.warn(`Permission ${permission} not granted`);
        }else{
          setItem("permissions", "1");
        }

        // Add a delay (you can adjust the duration as needed)
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      navigateBasedOnTheme();
      // console.log('All permissions granted. Redirecting to home...');
      // Your navigation logic here
    } catch (error) {
      console.error('Error requesting permissions:', error);
    }
  };
  const expandPara = (name: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [name]: !prev[name],
    }));
  };
  const navigateBasedOnTheme = () => {
    if (route?.params?.from ==="login") {
      navigation?.navigate("Symptoms", { name: 'login' });
      return;
    }
    navigation?.navigate("HealthAssessmentScreen");
  };


  interface Item {
    id: number;
    name: string;
    icon: JSX.Element;
    items: {
      title: string;
      description: string;
    }[];
  }

  interface PermissionMapping {
    [key: string]: string;
  }

  const renderAccordionItem = (item: Item, index: number) => {
    const permissionMapping: PermissionMapping = {
      'Camera': PermissionsAndroid.PERMISSIONS.CAMERA,
      'Location': PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      'Microphone': PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      'Storage': PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
    };

    return (
      <Pressable
        key={index}
        onPress={() => {
          expandPara(item.name);
        }}
        className=" shadow-lg flex-row justify-center items-center ">
        <View className="flex-row gap-4  items-center">
          <View className="flex-1  pr-3">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2  ">
                <View className="h-10 w-10 pl-1 items-center justify-center">
                  {item.icon}
                </View>
                <CustomText
                  fontWeight='semibold'
           
                  style={{fontSize: responsiveFontSize(2),color:theme.headingText}}>
                  {item.name}
                </CustomText>
              </View>
              <Pressable
                onPress={() => {
                  expandPara(item.name);
                }}
                className="p-1 bg-orange-400 rounded-md">
                {expandedItems[item.name] ? (
                  <ChevronUpIcon size={15} color={Colors.White} />
                ) : (
                  <ChevronDownIcon size={15} color={Colors.White} />
                )}
              </Pressable>
            </View>
            {expandedItems[item.name] ? (
              <View className="px-4">
                <CustomText
                  className=" mt-1  "
                  style={{fontSize: responsiveFontSize(1.6), lineHeight: 20,color:theme.subText}}>
                  {item.items[0].description}
                </CustomText>
                <View>
                  <CustomText
                    fontWeight='semibold'
                    className=" mt-2"
                    style={{fontSize: responsiveFontSize(1.7),color:theme.headingText}}>
                    {item.items[1].title}
                  </CustomText>
                  <CustomText
                    className="  mt-1 mb-2"
                    style={{fontSize: responsiveFontSize(1.6), lineHeight: 20,color:theme.subText}}>
                    {item.items[1].description}
                  </CustomText>
                  <ButtonLinear
                    title={`Grant ${item.name} Permission`}
                    white
                     colors={[Colors.primary,Colors.BlueCrayola]}
                    onPress={() => requestPermission(permissionMapping[item.name])}
                    style={{marginTop: 10, borderRadius: 50, height: 40}}
                  />
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </Pressable>
    );
  };

  return (
      <ImageBackground
          source={
            isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
          }
          style={{flex: 1, paddingTop: responsiveHeight(3)}}
          blurRadius={10}>
            <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />

    <View className="flex-1  px-2 pt-3">
      <CustomText fontWeight='semibold' className="text-right mr-3 mt-3 text-blue-400" onPress={()=>navigation?.navigate("Symptoms", {name: 'login'})}>
        Skip
      </CustomText>
      <View >
        <CustomText fontWeight='semibold'
          className="   text-center"
          style={{
            fontSize: responsiveFontSize(2.2),
            color: theme.headingText,
          }}>
          Permissions Required
        </CustomText>
        <CustomText
          className=" text-center"
          style={{fontSize: responsiveFontSize(1.5),color:theme.subText}}>
          Allow These permissions to continue app.
        </CustomText>
      </View>
      <ScrollView
        style={{
          marginTop: responsiveHeight(2),
          height: responsiveHeight(100),
          // marginBottom: responsiveHeight(10),
        }}
        className="px-3 ">
        {data.map((item, index) => (
          <Pressable
              style={{backgroundColor:theme.glassBackground,borderWidth:1, borderColor:theme.borderTransparent}}
            className={`w-full  items-center  h-auto  py-2 mb-3 rounded-md `}
            key={index}>
            {renderAccordionItem(item, index)}
          </Pressable>
        ))}
      </ScrollView>
      <View className="mx-2">
         {clickedPermissions >= totalPermissions ? (
          <ButtonLinear
            white
            title={'Next'}
            colors={[Colors.primary,Colors.BlueCrayola]}
            onPress={navigateBasedOnTheme}
            style={{ marginBottom: 10, borderRadius: 20 }}
          />
        ) : (
          <ButtonLinear
            white
           colors={[Colors.primary,Colors.BlueCrayola]}
            title={'Grant All Permissions'}
            onPress={requestPermissions}
            style={{ marginBottom: 10, borderRadius: BorderRadius.button}}
          />
        )}

      </View>
    </View>
              
    </ImageBackground>
  );
};

export default Permission;

// https://maps.googleapis.com/maps/api/geocode/json?latlng=26.8467,80.9462&key=AIzaSyBlQWQorcsM6UNRANCvUF11LyGdFexBNEA
