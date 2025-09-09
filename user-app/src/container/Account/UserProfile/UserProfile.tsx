import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {Colors} from 'configs';
import {
  default as Female,
  default as Male,
} from 'react-native-vector-icons/MaterialCommunityIcons';
import Calender from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import EditIcon from 'react-native-vector-icons/FontAwesome6';
import AddIcon from 'react-native-vector-icons/AntDesign';

// import TextInput from 'elements/TextInput';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import {CustomText} from 'components/Text/CustomText';
import Fonts from 'configs/Fonts';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import useCustomHeader from 'hooks/useCustomHeader';
import {ICON} from 'images/Icon';
import {StackNavigation} from 'navigation';
import LinearGradient from 'react-native-linear-gradient';
import Theme from 'style/Theme';
import {membersTypes} from 'type/usersTypes';
import {apiCallWithHeader} from 'utils/api/apiCall';
import CallIcon from 'react-native-vector-icons/FontAwesome';
import scale from 'utils/scale';
import CustomButton from 'components/Button/CustomButton';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import RBSheet from 'react-native-raw-bottom-sheet';
import ModalAddSomeone from 'components/ModalAddSomeone';
import BottomSheet from 'components/BottomSheet/BottomSheet';
import useLoadTheme from 'hooks/useLoadTheme';
import {customStyles, GET_HEALTH_ASSESSMENT_VITALS, SINGLE_USER_API} from 'configs/Const';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {AssessmentDataTypes} from './EditUserProfile/EditUserProfile';
import {getCurrentUser, getMainUser, getUserToken} from 'utils/localStorage/asynStorage';
import axios from 'axios';
import { PencilIcon } from 'react-native-heroicons/outline';
import { useTranslation } from 'react-i18next';

const UserProfile = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {height} = useWindowDimensions();
  const statusBarHeight = height * 0.05;
  const {
    params: {currentUser},
  }: any = route;
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {theme, isDarkMode} = useTheme();
  const [loading, setLoading] = useState<boolean>(false);
  const [isNewUserAdded, setIsNewUserAdded] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);
  const [userList, setUsersList] = useState<membersTypes[]>([]);
  const [editedUser, setEditedUser] = useState<membersTypes>();
  const [isEdit, setIsEdit] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentDataTypes>();
  const addProfileRef: React.MutableRefObject<any> = useRef<RBSheet>();
  const showModal = () => {
    addProfileRef.current.open();
  };
  const hideModal = () => {
    addProfileRef.current.close();
  };

  useCustomHeader('Edit Profile');

  useEffect(() => {
    getHealthAssessmentdata();
  }, []);

  let userHeight = currentUser?.height
    ? `${currentUser?.height}cm`
    : assessmentData?.heightInCm !== undefined &&
      `${assessmentData?.heightInCm}cm`;
  let userWeight = currentUser?.weight
    ? `${currentUser?.weight}kg`
    : assessmentData?.weight !== undefined && `${assessmentData?.weight}kg`;
  let userAge = currentUser?.weight
    ? `${currentUser?.age}y`
    : assessmentData?.age !== undefined && `${assessmentData?.age}`;



  const getHealthAssessmentdata = async () => {
    try {
      const token = await getUserToken();
      const response = await axios.get(GET_HEALTH_ASSESSMENT_VITALS, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = response.data;
      if (result?.status) {
        setAssessmentData(result?.data);
      }
    } catch (error) {
      console.log('error?.response', error);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getUserProfiles();
    }, [isNewUserAdded]),
  );

  useEffect(() => {
    if (isNewUserAdded) {
      setIsNewUserAdded(false);
    }
  }, [isNewUserAdded]);
  const formatName = (name: string) => {
    return name?.split(' ')[0];
  };
  const getUserProfiles = async () => {
    try {
      setLoading(true);
      const res = await apiCallWithHeader('profiles', 'GET');
      if (res.data.profiles) {
        let filterUser = res.data.profiles.filter(
          user => user?.is_primary == false,
        );
        setUsersList(filterUser);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  // console.log("Current User ",currentUser)
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      scrollEventThrottle={16}
      bounces={false}
      onScroll={handleScroll}
      showsVerticalScrollIndicator={false}>
      <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
      <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1}}
        blurRadius={10}
        className=" px-2 pt-2">
        <View className="px-2 py-4">
          <View
            style={{
              alignItems: 'flex-start',
            }}>
            <ButtonIconHeader
              title={t("navigation.my_profile")}
              tintColor={theme.headingText}
              titleColor={theme.headingText}
              borderColor={theme.headingText}
            />
          </View>
        </View>

        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <View  style={[styles.body,{backgroundColor:theme.glassBackground}]}>
            <View style={styles.profileContainerMain}>
              <View style={styles.profileContainer}>
                {currentUser?.photo ? (
                  <>
                    <AvatarComponent
                      imageSource={{
                        uri: currentUser?.photo || currentUser?.photo,
                      }}
                      size={responsiveWidth(35)}
                      borderColor={Colors.borderColor}
                      borderWidth={3}
                      style={{marginTop: responsiveHeight(15)}}
                    />
                    <TouchableOpacity
                      onPress={() => navigate('EditProfile', {currentUser})}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 15,
                        elevation: 4,
                        padding: 6,
                        borderRadius: 40,
                        borderWidth: 3,
                        borderColor: Colors.White,
                        backgroundColor: Colors.primary,
                      }}>
                      <EditIcon name="pen" size={12} color={Colors.White} />
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <AvatarComponent
                      name={currentUser?.name}
                      size={responsiveWidth(25)}
                      borderColor={Colors.borderColor}
                      borderWidth={3}
                      style={{marginTop: responsiveHeight(15)}}
                    />
                    <TouchableOpacity
                      onPress={() => navigate('EditProfile', {currentUser})}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 5,
                        elevation: 4,
                        padding: 6,
                        borderRadius: 40,
                        borderWidth: 3,
                        borderColor: Colors.White,
                        backgroundColor: Colors.primary,
                      }}>
                      <EditIcon name="pen" size={12} color={Colors.White} />
                    </TouchableOpacity>
                  </>
                )}
              </View>
              <View
                style={{
                  marginLeft: 10,
                  marginTop: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {currentUser?.name || currentUser?.full_name ? (
                  <CustomText
                    variant="normal"
                    style={{
                      fontSize: responsiveFontSize(2),
                      textAlign: 'center',
                      lineHeight: responsiveFontSize(2.8),
                      color: theme.headingText,
                    }}
                    fontWeight="semibold">
                    {currentUser?.name || currentUser?.full_name}
                  </CustomText>
                ) : null}

                {currentUser?.email ? (
                  <View className="flex-row gap-x-2 items-center rounded-full">
                    {currentUser?.email ? (
                      <CustomText
                        variant="normal"
                        style={{
                          fontSize: responsiveFontSize(1.4),
                          lineHeight: responsiveFontSize(2),
                          textAlign: 'center',
                          color: theme.subText,
                        }}
                        fontWeight="semibold">
                        {currentUser?.email}
                      </CustomText>
                    ) : null}
                  </View>
                ) : null}

                <View className="  flex-row gap-x-2 items-center    rounded-full">
                  {currentUser?.phone ? (
                    <CustomText
                      variant="normal"
                      style={[styles.label, {color: theme.subText}]}>
                      {currentUser?.phone}
                    </CustomText>
                  ) : null}
                </View>
              </View>
            </View>
            <View>
              <View
                style={{height: 1,backgroundColor:theme.borderTransparent}}
               
              />
              <View className="flex-row   justify-around items-center ">
                <View
                  className="items-center justify-center py-4 rounded-lg"
                  style={{width: responsiveWidth(28)}}>
                  <View
                    className={`items-center justify-center ${
                      isDarkMode ? 'bg-black/30' : 'bg-white/70'
                    }`}
                    style={{
                      height: responsiveWidth(20),
                      width: responsiveWidth(20),
                      borderRadius: responsiveWidth(50),
                    }}>
                    <Image
                      source={ICON.height}
                      resizeMode="contain"
                      style={{
                        height: responsiveWidth(10),
                        width: responsiveWidth(10),
                      }}
                    />
                  </View>
                  <View className=" justify-center pt-2 items-center">
                    <CustomText
                      className="  px-2 "
                      variant="normal"
                      style={[styles.iconLabel, {color: theme.headingText}]}>
                      {t("health_score_card.height")}
                    </CustomText>

                    <CustomText
                      className="  px-2 "
                      variant="normal"
                      style={[styles.iconSubLabel, {color: theme.subText}]}>
                      {currentUser?.height ? `${currentUser?.height}Cm` : '--'}
                    </CustomText>
                  </View>
                </View>
                <View
                  className="items-center justify-center py-4 rounded-lg"
                  style={{width: responsiveWidth(28)}}>
                  <View
                    className={`items-center justify-center ${
                      isDarkMode ? 'bg-black/30' : 'bg-white/70'
                    }`}
                    style={{
                      height: responsiveWidth(20),
                      width: responsiveWidth(20),
                      borderRadius: responsiveWidth(50),
                    }}>
                    <Image
                      source={ICON.weight}
                      resizeMode="contain"
                      style={{
                        height: responsiveWidth(10),
                        width: responsiveWidth(10),
                      }}
                    />
                  </View>
                  <View className=" pt-2 justify-center  items-center">
                    <CustomText
                      className="px-2 "
                      variant="normal"
                      style={[styles.iconLabel, {color: theme.headingText}]}>
                      {t("health_score_card.weight")}
                    </CustomText>

                    <CustomText
                      className="px-2"
                      variant="normal"
                      style={[styles.iconSubLabel, {color: theme.subText}]}>
                      {currentUser?.weight ? `${currentUser?.weight}Kg` : '--'}
                    </CustomText>
                  </View>
                </View>
                <View
                  className="items-center justify-center py-4 rounded-lg "
                  style={{width: responsiveWidth(28)}}>
                  <View
                    className={`items-center justify-center ${
                      isDarkMode ? 'bg-black/30' : 'bg-white/70'
                    }`}
                    style={{
                      height: responsiveWidth(20),
                      width: responsiveWidth(20),
                      borderRadius: responsiveWidth(50),
                    }}>
                    <Image
                      source={ICON.age}
                      resizeMode="contain"
                      style={{
                        height: responsiveWidth(10),
                        width: responsiveWidth(10),
                      }}
                    />
                  </View>
                  <View className=" pt-2 justify-center  items-center">
                    <CustomText
                      className="  px-2 "
                      variant="normal"
                      style={[styles.iconLabel, {color: theme.headingText}]}>
                      {t("health_score_card.age")}
                    </CustomText>

                    <CustomText
                      className="px-2"
                      variant="normal"
                      style={[styles.iconSubLabel, {color: theme.subText}]}>
                      {currentUser.age ? `${currentUser.age}Yrs`  : '--'}
                    </CustomText>
                  </View>
                </View>
              </View>
              <View />
              <View
               style={{height: 1,backgroundColor:theme.borderTransparent}}
              />
              <View className="px-4 mt-6">
                <View className="flex-row justify-between items-center">
                  <CustomText
                    className="  px-2 "
                    variant="normal"
                    fontWeight="semibold"
                    style={{
                      fontSize: responsiveFontSize(2),
                      lineHeight: responsiveFontSize(3),
                      color: theme.headingText,
                    }}>
                    {t('navigation.family_members')}
                  </CustomText>
                  <TouchableOpacity onPress={()=>{
                    showModal()
                    setIsEdit(false)
                  }
                  }>
                    <AddIcon
                      name="pluscircleo"
                      color={Colors.Malachite}
                      size={responsiveScreenFontSize(3)}
                    />
                  </TouchableOpacity>
                </View>
                {userList.length === 0 ? (
                  <View className="items-center justify-center self-center w-full mt-4">
                    <CustomText
                      variant="normal"
                      className="text-red-500 mt-4 mb-3"
                      style={{
                        fontSize: responsiveFontSize(1.4),
                        textAlign: 'center',
                      }}>
                     {t('not_found.member_not_found')}
                    </CustomText>
                    <CustomButton
                      title="Add"
                      variant="custom"
                      size="small"
                      customColor={{
                        backgroundColor: 'transparent',
                        textColor: Colors.Malachite,
                        borderColor: Colors.Malachite,
                      }}
                      type="outlined"
                      borderRadius={100}
                      
                      style={{paddingHorizontal: 20,}}
                      onPress={showModal}
                      icon={
                        <AddIcon
                          name="plus"
                          size={16}
                          color={Colors.Malachite}
                        />
                      }
                      iconPosition="left"
                    />
                  </View>
                ) : null}

              
                <View className='mt-3'>
               {userList.length > 0
                  ? userList.map((item, index) => (
                      <Pressable
                        onPress={() => {
                          setEditedUser(item);
                          showModal();
                          setIsEdit(true);
                        }}
                        key={index}
                        className={` my-2 py-6 flex-row items-center  ${
                          isDarkMode ? 'bg-black/30' : 'bg-white/70'
                        }`}
                        style={{
                          padding: 10,
                          borderRadius: 10,
                        }}>
                        {item?.photo ? (
                          <AvatarComponent
                            imageSource={{uri: item?.photo}} // Provide the image source here
                            size={responsiveWidth(19)}
                            borderColor={Colors.borderColor}
                            borderWidth={2}
                          />
                        ) : (
                          <AvatarComponent
                            name={item?.name}
                            size={responsiveWidth(18)}
                          />
                        )}

                      
                       <View>
                          <CustomText
                            variant="normal"
                            fontWeight="semibold"
                            className=" ml-4 "
                            style={[
                              styles.userName,
                              {color: theme.headingText},
                            ]}>
                            {formatName(item.name)}
                          </CustomText>
                         
                            <View className="flex-row items-center ml-3 ">
                                        <View className="flex-row items-center ml-1 ">
                                          {item?.age ? (
                                            <>
                                              <Calender
                                                name="calendar"
                                                size={responsiveFontSize(2)}
                                                color={Colors.Gray}
                                              />
                                              <CustomText
                                                variant="small"
                                                fontWeight="regular"
                                                style={{
                                                  marginLeft: 5,
                                                  marginTop: 3,
                                                  color: theme.subText,
                                                }}>
                                                {item?.age && `${item?.age}y`}
                                              </CustomText>
                                            </>
                                          ) : null} 
                                        </View>
                                        <View className="flex-row items-center ">
                                          <View className=" items-center h-6 w-6 justify-center shadow  rounded-full ">
                                            {!item?.gender || item?.gender.toLowerCase() === 'male' ? (
                                              <Male
                                                size={responsiveFontSize(2)}
                                                color={Colors.Gray}
                                                name="gender-male"
                                              />
                                            ) : (
                                              <Female
                                                size={responsiveFontSize(2)}
                                                color={Colors.Gray}
                                                name="gender-female"
                                              />
                                            )}
                                          </View>
                                          <CustomText
                                            variant="small"
                                            fontWeight="regular"
                                            style={{marginTop: 3, color: theme.subText}}>
                                            {!item?.gender || item?.gender.toLowerCase() === 'male'
                                              ? 'Male'
                                              : 'Female'}
                                          </CustomText>
                                        </View>
                                      </View>
                        </View>
                        <View className='absolute right-2 top-2'>
                          <MaterialCommunityIcons name='pencil-circle-outline' size={responsiveFontSize(3.5)} color={Colors.primary}/>
                        </View>
                      </Pressable>
                    ))
                  : null}
               </View>
               
              </View>
            </View>
          </View>
        </ScrollView>
        <RBSheet
          ref={addProfileRef}
          animationType="slide"
          height={responsiveHeight(90)}
          closeOnDragDown={false}
          closeOnPressMask={true}
          closeOnPressBack={true}
          customStyles={{
            wrapper: {
              backgroundColor: 'rgba(0,0,0,0.5)',
            },
            draggableIcon: {
              backgroundColor: Colors.Gray,
            },
            container: {
              elevation: 20,
              borderTopRightRadius: 20,
              borderTopLeftRadius: 20,
              alignSelf: 'center',
              backgroundColor: theme.background,
            },
          }}>
          <View style={{padding: 16}}>
            <ModalAddSomeone
              close={hideModal}
              open={showModal}
              setIsNewUserAdded={setIsNewUserAdded}
              editedUser={editedUser}
              isEdit={isEdit}
            />
          </View>
        </RBSheet>
      </ImageBackground>
    </ScrollView>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    borderRadius: 10,
    paddingBottom: responsiveHeight(5),
  },
  iconLabel: {
    fontSize: responsiveFontSize(2),
    color: Colors.Gray,
  },
  userName: {
    fontSize: responsiveFontSize(2),
    color: Colors.Dark,
  },
  subLabel: {
    fontSize: responsiveFontSize(1.8),
  },
  iconSubLabel: {
    fontSize: responsiveFontSize(2),
    color: Colors.Dark,
    fontWeight: 'bold',
  },
  header: {
    marginTop: 30,
    paddingHorizontal: responsiveWidth(5),
  },

  profileContainerMain: {
    zIndex: 99,
    width: responsiveWidth(70),
    alignSelf: 'center',
    paddingVertical: responsiveHeight(4),
    marginTop: responsiveHeight(-13),
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveWidth(20),
    alignSelf: 'center',
    //
  },
  profilePhoto: {
    height: responsiveWidth(25),
    width: responsiveWidth(25),
    borderRadius: responsiveWidth(20),
    borderColor: Colors.Malachite,
    borderWidth: 4,
  },

  profileBtn: {
    position: 'absolute',
    right: 10,
    borderWidth: 1,
    width: responsiveWidth(40),
    alignSelf: 'center',
    marginVertical: responsiveHeight(2),
  },
  mainContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
  },
  buttonContainer: {
    justifyContent: 'center',
    backgroundColor: '#fff',
    width: '100%',
  },

  label: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: 'bold',
  },
});
