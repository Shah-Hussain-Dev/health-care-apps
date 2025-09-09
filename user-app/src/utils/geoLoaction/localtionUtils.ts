import { PermissionsAndroid, Alert, Linking, ToastAndroid } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import { GOOGLE_MAP_API_KEY } from 'configs/Const';

export const requestLocation = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission Required!',
        message: 'This app needs access to your location.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    } else {
      Alert.alert(
        'Location Permission Required!',
        'Go to App Settings -> Permissions -> Location Permission -> Allow',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          { text: 'Yes', onPress: () => Linking.openSettings() },
        ],
      );
      return false;
    }
  } catch (err) {
    console.warn(err);
    return false;
  }
};

export const getCurrentLocation = async (setLoading, setLocation) => {
  setLoading(true);
  try {
    const position = await new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
      });
    });

    if (!position) {
      Alert.alert('Location Error', 'Please enable location services.');
      return;
    }

    const { latitude, longitude } = position.coords;
    Geocoder.init(GOOGLE_MAP_API_KEY);
    const json = await Geocoder.from(latitude, longitude);
    const addressComponents = json?.results[0]?.address_components;

    if (addressComponents) {
      const formattedAddress = json.results[0].formatted_address;
      setLocation({ longitude, latitude, address: formattedAddress });
    }
  } catch (error) {
    ToastAndroid.show(error.message, ToastAndroid.BOTTOM);
  } finally {
    setLoading(false);
  }
};
