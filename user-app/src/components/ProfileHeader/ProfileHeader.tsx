import {
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Theme from 'style/Theme';
import {Colors} from 'configs';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import {CustomText} from 'components/Text/CustomText';
import {
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useTheme} from 'configs/theme/ThemeProvider';
import {StackNavigation} from 'navigation';
import {useNavigation} from '@react-navigation/native';
import MarkerIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {currentUserType} from 'type/usersTypes';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {storeCurrentUser} from 'utils/localStorage/asynStorage';
import {switchUser} from 'redux/reducers/currentUserSlice';
import {SINGLE_USER_API} from 'configs/Const';
import {useDispatch} from 'react-redux';

import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { useUserProfile } from 'services/userApi';

type Props = {
  address: any;
};

const ProfileHeader = ({address}: Props) => {
  const {navigate} = useNavigation<StackNavigation>();
  const {theme} = useTheme();
  const dispatch = useDispatch();
  // const [profileData, setProfileData] = useState<currentUserType>();
  // const [miniLoader, setMiniLoader] = useState(true);
  const {data:profileData,isLoading:miniLoader} =useUserProfile()

  // useEffect(() => {
  //   getUser();
  // }, []);

  // const getUser = async () => {
  //   try {
  //     setMiniLoader(true);
  //     const response = await apiCallWithHeader(SINGLE_USER_API, 'POST');
  //     const result = response.data;
  //     dispatch(switchUser(result?.profile));
  //     storeCurrentUser(result?.profile);
  //     setProfileData(result?.profile);
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setMiniLoader(false);
  //   }
  // };

  return (
    <View style={styles.container}>
      {miniLoader ? (
        // ---------------- SHIMMER BLOCK ----------------
        <View className="flex-row items-center">
          {/* Avatar shimmer */}
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={{
              width: responsiveWidth(15),
              height: responsiveWidth(15),
              borderRadius: 100,
            }}
          />
          <View style={{marginLeft: 12, flex: 1}}>
            {/* Name shimmer */}
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              style={{
                width: responsiveWidth(40),
                height: 16,
                borderRadius: 6,
                marginBottom: 8,
              }}
            />
            {/* Address shimmer */}
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              style={{
                width: responsiveWidth(30),
                height: 14,
                borderRadius: 6,
              }}
            />
          </View>
        </View>
      ) : (
        // ---------------- PROFILE DATA ----------------
        <View className="flex-row justify-between items-center flex-1">
          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => navigate('SettingStack')}>
            {profileData?.photo ? (
              <AvatarComponent
                imageSource={{uri: profileData?.photo}}
                size={responsiveWidth(15)}
                style={{
                  borderRadius: 100,
                  borderWidth: 1,
                  borderColor: Colors.White,
                }}
              />
            ) : (
              <AvatarComponent
                name={profileData?.full_name}
                size={responsiveWidth(13)}
                style={{
                  backgroundColor: Colors.primary,
                  borderRadius: 100,
                  borderWidth: 2,
                  borderColor: Colors.White,
                }}
              />
            )}
            <View style={{marginLeft: 12, flex: 1}}>
              <CustomText
                style={{
                  fontSize: responsiveFontSize(2),
                  lineHeight: responsiveFontSize(2.5),
                  color: theme.headingText,
                }}
                variant="normal"
                fontWeight="semibold">
                {profileData?.full_name}
              </CustomText>
              {address ? (
                <View className="flex-row items-center mt-1">
                  <MarkerIcon
                    size={15}
                    name="map-marker"
                    color={theme.headingText}
                  />
                  <CustomText
                    style={{
                      color: theme.headingText,
                      fontSize: responsiveFontSize(1.3),
                      lineHeight: responsiveFontSize(1.5),
                      marginLeft: 4,
                    }}>
                    {address}
                  </CustomText>
                </View>
              ) : null}
            </View>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default ProfileHeader;

const styles = StyleSheet.create({
  container: {
    ...Theme.flexRow,
    borderRadius: 5,
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
});
