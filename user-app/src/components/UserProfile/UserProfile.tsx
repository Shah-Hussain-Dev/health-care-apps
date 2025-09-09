import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import { Colors } from 'configs';
import { StackNavigation } from 'navigation';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import { CustomText } from 'components/Text/CustomText';
import MarkerIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { currentUserType } from 'type/usersTypes';

interface UserProfileProps {
  profileData: currentUserType;
  address?: string;
  theme: any;
}

const UserProfile: React.FC<UserProfileProps> = ({ profileData, address, theme }) => {
  const { navigate } = useNavigation<StackNavigation>();

  return (
    <View className="flex-row justify-between items-center flex-1">
      <TouchableOpacity
        className="flex-row items-center"
        onPress={() => navigate('SettingStack')}
      >
        {profileData?.photo ? (
          <AvatarComponent
            imageSource={{ uri: profileData.photo }}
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
        <View style={{ width: responsiveWidth(50), marginLeft: 10 }}>
          <CustomText
            style={{
              fontSize: responsiveFontSize(2),
              lineHeight: responsiveFontSize(2.5),
              color: theme.headingText,
            }}
            variant="normal"
            fontWeight="semibold"
            className=" ml-1"
          >
            {profileData?.full_name}
          </CustomText>
          {address ? (
            <View className="flex-row items-center rounded-full p-1">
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
                  marginLeft: 2,
                }}
              >
                {address}
              </CustomText>
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default UserProfile;