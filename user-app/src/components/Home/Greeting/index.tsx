import React, {memo, useEffect, useState} from 'react';
import {View, StyleSheet, Image} from 'react-native';
import Theme from 'style/Theme';
import Text from 'elements/Text';
import {AVATAR} from 'images/Avatar';
import {BASE_URL} from 'configs/Const';
import {getItem} from 'utils/localStorage/asynStorage';
import {IMAGE} from 'images/Image';
import scale from 'utils/scale';
import {Colors} from 'configs';

interface GreetingProps {}

const Greeting = memo((props: GreetingProps) => {
  const [profileData, setProfileData] = useState([]);
  const [userToken, setUserToken] = useState(null);

  async function getUserToken() {
    let token = await getItem('token');
    if (token) {
      setUserToken(token);
    } else {
      console.log(
        'Token not found in AsyncStorage. Perform login or set the token.',
      );
    }
  }
  async function getUserProfile() {
    let url = `${BASE_URL}/profiles`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `${userToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      setProfileData(data.data);
    } catch (error) {
      // console.error('Error:', error.message);
    }
  }

  useEffect(async () => {
    getUserToken();
    if (userToken) {
      await getUserProfile();
    }
  }, [profileData]);

  const userProfile = profileData.slice(-1);

  return (
    <View style={styles.container}>
      {/* <Image source={IMAGE.logo} style={styles.logo} resizeMode="center" /> */}
      {userProfile.map(user => (
        <>
          <View style={styles.profilePhotoContainer}>
            <Image
              source={{uri: user?.profile_pic}}
              style={styles.profilePhoto}
            />
          </View>

          <View style={{justifyContent: 'space-between', height: 40}}>
            <Text size={17} lineHeight={20} bold>
              {user.name}
            </Text>
            <Text size={15} lineHeight={18}>
              How’re you today?
            </Text>
          </View>
        </>
      ))}
    </View>
  );
});

export default Greeting;

const styles = StyleSheet.create({
  container: {
    ...Theme.flexRow,
    elevation: 4,
    backgroundColor: '#fff',
    borderRadius: 5,
    flex: 1,
    marginRight: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  profilePhoto: {width: 50, height: 50, borderRadius: 50},
  profilePhotoContainer: {
    width: 60,
    height: 60,
    backgroundColor: Colors.primary,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    marginRight: 10,
    elevation: 4,
  },

  // logo: {
  //   marginBottom: scale(12, true),
  //   marginLeft: scale(12),
  //   // width: scale(60),
  //   height: scale(60),
  // },
});
