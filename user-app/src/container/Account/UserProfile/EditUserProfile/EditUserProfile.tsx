import {useNavigation, useRoute} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  ImageBackground,
  Keyboard,
  LogBox,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import LucideIcon from 'react-native-vector-icons/Feather';

import {Colors} from 'configs';
import ImagePicker from 'react-native-image-crop-picker';
import {IconButton, Modal, PaperProvider, Portal} from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

// import TextInput from 'elements/TextInput';
import axios from 'axios';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import {
  customStyles,
  GET_HEALTH_ASSESSMENT_VITALS,
  UPDATE_MEMBER_PROFILE,
  UPDATE_PROFILE,
} from 'configs/Const';
import Fonts from 'configs/Fonts';
import {useTheme} from 'configs/theme/ThemeProvider';
import {Country} from 'container/Account/Login';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import Text from 'elements/Text';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {StackNavigation} from 'navigation';
import CountryPicker from 'react-native-country-picker-modal';
import Toast from 'react-native-toast-message';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import CrossIcon from 'react-native-vector-icons/Entypo';
import {getUserToken} from 'utils/localStorage/asynStorage';
import scale from 'utils/scale';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import validationEmail from 'utils/validation/email';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {CustomText} from 'components/Text/CustomText';
import RBSheet from 'react-native-raw-bottom-sheet';
import moment from 'moment';
import DropDownPicker from 'react-native-dropdown-picker';
import { QueryClient, useQueryClient } from '@tanstack/react-query';
export interface AssessmentDataTypes {
  age: string;
  bmi: number;
  height: Height;
  heightInCm: number;
  totalHealthScore: number;
  weight: number;
}

export interface Height {
  feet: number;
  inches: number;
}

const EditUserProfile = () => {
  const route = useRoute();
  const navigation = useNavigation<StackNavigation>();
  const {
    params: {currentUser},
  }: any = route;
  const refRBSheet: React.MutableRefObject<any> = useRef();
  const [name, setName] = useState<string>(currentUser?.full_name);
  const [email, setEmail] = useState<string>(currentUser?.email || '');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [openGenderPick, setOpenGenderPick] = useState(false);
  const [photo, setPhoto] = useState({
    name: currentUser?.full_name,
    type: 'image/jpeg',
    uri: currentUser?.photo,
    img_url: currentUser?.photo,
    isBase64: false,
  });

  const [assessmentData, setAssessmentData] = useState<AssessmentDataTypes>();
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [gender, setGender] = useState<string>(
    currentUser?.gender === 0 ? 'Male' : 'Female',
  );

  // console.log("currentUser", JSON.stringify(currentUser, null, 2));
  const [height, setHeight] = useState<string>(currentUser?.height);
  const [weight, setWeight] = useState<string>(currentUser?.weight);
  const [dob, setDob] = useState<string>(currentUser?.dob);
  const [mobile, setMobile] = useState(currentUser?.phone?.slice(3));
  const [withFlag, setWithFlag] = useState<boolean>(true);
  const [countryCode, setCountryCode] = useState<string>('IN');
  const [country, setCountry] = useState<Country>(null);
  const [openCountryCodeModal, setOpenCountryCodeModal] = useState(false);
  const [otp, setOtp] = useState<string>('');
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [withFilter, setWithFilter] = useState<boolean>(true);
  const [withAlphaFilter, setWithAlphaFilter] = useState<boolean>(true);
  const [withCallingCode, setWithCallingCode] = useState<boolean>(true);
  const [isBlurred, setIsBlurred] = useState(false);
  const [selectedGender, setSelectedGender] = useState('');
 const queryClient = useQueryClient();
  const [items, setItems] = useState([
    {label: 'Male', value: 'Male'},
    {label: 'Female', value: 'Female'},
  ]);
  const [withCountryNameButton, setWithCountryNameButton] =
    useState<boolean>(false);
  // console.log("userHeight: " + userHeight)
  // console.log("userWeight: " + userWeight)
  const onSelect = country => {
    setCountryCode(country.cca2);
    setCountry(country);
  };

  const handleConfirm = (date: string) => {
    const formattedBirthdate = moment(date).format('YYYY-MM-DD');

    // Calculate current age
    const currentYear = moment().year();
    const birthYear = moment(date).year();
    const age = currentYear - birthYear;

    // Validate age
    if (age < 18 || age > 100) {
      showNotification(
        'error',
        'Error',
        'Date of Birth must result in an age between 18 and 100 years.',
      );
      return;
    }

    setDob(formattedBirthdate);
    hideDatePicker();
  };

  useEffect(() => {
    let gender = currentUser?.gender && currentUser?.gender ? 'Female' : 'Male';
    setSelectedGender(gender);
  }, []);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  // useEffect(() => {
  //   getHealthAssessmentdata();
  // }, []);
  // const getHealthAssessmentdata = async () => {
  //   try {
  //     const token = await getUserToken();
  //     const response = await axios.get(GET_HEALTH_ASSESSMENT_VITALS, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //     const result = response.data;
  //     if (result?.status) {
  //       setAssessmentData(result?.data);
  //     }
  //   } catch (error) {
  //     console.log('error?.response', error);
  //   }
  // };

  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);
  const handleImagePicker = async (type: string) => {
    try {
      let image;
      refRBSheet.current.close();
      if (type === 'gallery') {
        image = await ImagePicker.openPicker({
          width: 200,
          height: 200,
          compressImageMaxHeight: 200,
          compressImageMaxWidth: 200,
          cropping: true,
          // cropperCircleOverlay: true,
          mediaType: 'photo',
          includeBase64: true,
          compressImageQuality: 0.5,
        });
      } else {
        image = await ImagePicker.openCamera({
          width: 200,
          height: 200,
          compressImageMaxHeight: 200,
          compressImageMaxWidth: 200,
          cropping: true,
          // cropperCircleOverlay: true,
          mediaType: 'photo',
          includeBase64: true,
          compressImageQuality: 0.5,
        });
      }
      // Generate a dynamic name for the image
      const timestamp = new Date().getTime();
      const imageName = `image_${timestamp}`;
      const base64Data = `data:image/jpeg;base64,${image.data}`;
      setPhoto({
        uri: image.path,
        name: imageName, // Set the dynamic image name
        type: image.mime,
        img_url: base64Data,
        isBase64: true,
      });
    } catch (error) {
      // showNotification('error', 'Error', 'Image not supported');
      console.log('Error photo upload', error);
    }
  };

  const toastConfig = getToastConfig();

  const onSubmit = async () => {
    if (height && Number(height) < 36) {
      showNotification('error', 'Error', 'Height must be greater than 36cm');
      setLoading(false);
      return;
    }
    if (height && Number(height) > 272) {
      showNotification('error', 'Error', 'Height must be less than 272cm');
      setLoading(false);
      return;
    }
    if (weight && Number(weight) <= 15) {
      showNotification('error', 'Error', 'Weight must be greater than 15kg');
      setLoading(false);
      return;
    }
    if (email && !validationEmail(email)) {
      showNotification('error', 'Error', 'Invalid Email.');
      setLoading(false); // Stop loading if validation fails
      return; // Exit the function if email is invalid
    }

    let isBase64 = photo?.img_url === currentUser?.photo ? false : true;
    const payload = {
      profile_id: currentUser?.profile_id,
      name,
      email,
      date_of_birth: dob,
      gender: selectedGender.toLowerCase(),
      photo: photo?.img_url,
      height,
      weight,
      isBase64: isBase64,
      is_primary: true,
    };

    try {
      setLoading(true);
      const token = await getUserToken();
      const response = await axios.post(UPDATE_PROFILE, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = response.data;

      if (!result?.status) {
        showNotification('error', 'Error', result?.message);
        setLoading(false); // Stop loading if response status is false
        return; // Exit the function if response status is false
      }

      if (result?.status) {
        queryClient.invalidateQueries({queryKey:["userProfile"]})
        showNotification('success', 'Success', 'Profile Updated Successfully.');
         navigation.navigate("Home");
        // setTimeout(() => {
        //   navigation.navigate("MainTab");
        // }, 1500);
      }
    } catch (error) {
      if (error.response) {
        showNotification('error', 'Error', error?.response?.data?.message);
      }
    } finally {
      setLoading(false); // Ensure loading state is reset in finally block
    }
  };
  const {theme, isDarkMode} = useTheme();
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  return (
    <PaperProvider>
      <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1}}
        blurRadius={10}
        className="pt-6">
        <ScrollView
          className="px-4 "
          style={styles.container}
          onScroll={handleScroll}
          showsVerticalScrollIndicator={false}>
          <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
          <View
            style={{
              height: responsiveHeight(20),
            }}>
            <View
              style={{
                alignItems: 'flex-start',
              }}>
              <ButtonIconHeader
                title={'Update Profile'}
                titleColor={theme.headingText}
                backgroundColor="transparent"
                borderColor={theme.headingText}
                tintColor={theme.headingText}
              />
            </View>
          </View>

          <View style={[styles.body, {backgroundColor: theme.glassBackground}]}>
            <View style={styles.profileContainerMain}>
              <Pressable style={styles.profileContainer}>
                {photo.img_url ? (
                  <AvatarComponent
                    imageSource={{uri: photo?.img_url || currentUser?.photo}} // Provide the image source here
                    size={responsiveWidth(25)}
                    borderColor={Colors.White}
                    borderWidth={3}
                  />
                ) : (
                  <AvatarComponent
                    name={currentUser?.name}
                    borderColor={Colors.White}
                    backgroundColor={Colors.primary}
                    borderWidth={3}
                    size={responsiveWidth(25)}
                  />
                )}

                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: -10,
                    elevation: 4,
                  }}>
                  <IconButton
                    theme={{colors: {primary: 'white'}}}
                    icon="camera"
                    size={15}
                    mode="contained"
                    onPress={() => refRBSheet.current.open()}
                  />
                </TouchableOpacity>
              </Pressable>
            </View>
            <View style={styles.mainContainer}>
              <ScrollView
                contentContainerStyle={styles.main}
                showsVerticalScrollIndicator={false}
                onScroll={handleScroll}>
                <View
                  style={{
                    marginTop: responsiveHeight(1),
                    marginBottom: responsiveHeight(2),
                  }}>
                  <CustomText
                    style={{
                      fontSize: responsiveFontSize(2),
                      color: theme.headingText,
                    }}>
                    Full Name
                  </CustomText>
                  <TextInput
                    value={name}
                    style={[
                      styles.inputField,
                      {
                        borderWidth: 1,
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        color: theme.headingText,
                      },
                    ]}
                    onChangeText={text =>
                      setName(text.replace(/[^a-zA-Z\s]/g, ''))
                    }
                    placeholder="Your name goes here"
                  />
                </View>
                <CustomText
                  style={{
                    color: theme.headingText,
                    fontSize: responsiveFontSize(2),
                  }}>
                  Mobile
                </CustomText>
                <View
                  pointerEvents="none"
                  style={{
                    marginBottom: responsiveHeight(2),
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderColor: isDarkMode ? Colors.Gray : Colors.White,
                    height: responsiveHeight(7),
                  }}>
                  <TouchableOpacity
                    style={[
                      styles.countryCode,

                      {
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        backgroundColor: theme.borderColor,
                        opacity: 0.6,
                      },
                    ]}
                    onPress={() => setOpenCountryCodeModal(true)}>
                    <CountryPicker
                      {...{
                        countryCode,
                        withFilter,
                        withFlag,
                        withCountryNameButton,
                        withAlphaFilter,
                        withCallingCode,
                        onSelect,
                      }}
                      containerButtonStyle={{}}
                      visible={openCountryCodeModal ? true : false}
                    />
                    <CustomText
                      style={[styles.mobileText, {color: theme.headingText}]}>
                      +{countryCode === 'IN' ? '91' : country?.callingCode}
                    </CustomText>
                  </TouchableOpacity>
                  <TextInput
                    value={mobile}
                    onChangeText={setMobile}
                    placeholder="Enter your number"
                    keyboardType={'numeric'}
                    editable={false}
                    placeholderTextColor={theme.subText}
                    style={[
                      styles.input,

                      {
                        // height: '95%',
                        lineHeight: responsiveFontSize(2.9),
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        fontSize: responsiveFontSize(2),
                        backgroundColor: theme.borderColor,
                        color: theme.headingText,
                        opacity: 0.6,
                      },
                    ]}
                  />
                  {/* {mobile?.length === 10 && (
                    <CheckIcon
                      name="checkcircle"
                      size={20}
                      color={Colors.Malachite}
                      style={{position: 'absolute', right: responsiveWidth(3)}}
                    />
                  )}
                  {(mobile?.length < 10 && mobile) || mobile?.length > 10 ? (
                    <CrossIcon
                      name="circle-with-cross"
                      size={20}
                      color="red"
                      style={{position: 'absolute', right: responsiveWidth(3)}}
                    />
                  ) : null} */}
                </View>
                <View style={styles.inputContainer}>
                  <CustomText
                    style={{
                      fontSize: responsiveFontSize(2),
                      color: theme.headingText,
                    }}>
                    Email
                  </CustomText>
                  <TextInput
                    value={email}
                    onChangeText={text => setEmail(text.toLocaleLowerCase())}
                    style={[
                      styles.inputField,
                      {
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        color: theme.headingText,
                      },
                    ]}
                    placeholderTextColor={theme.subText}
                    isShowIcon={isValidEmail}
                    placeholder="Enter email address"
                    icon={
                      <CheckIcon
                        name="checkcircle"
                        size={20}
                        color={Colors.Malachite}
                        style={{position: 'absolute'}}
                      />
                    }
                  />
                </View>
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}>
                    <View
                      style={[
                        styles.inputContainer,
                        {flex: 1, justifyContent: 'center'},
                      ]}>
                      <CustomText
                        style={{
                          fontSize: responsiveFontSize(2),
                          color: theme.headingText,
                        }}>
                        Date of Birth
                      </CustomText>
                      <Pressable
                        onPress={showDatePicker}
                        style={[
                          styles.inputField,
                          {
                            borderColor: isDarkMode
                              ? Colors.Gray
                              : Colors.White,
                          },
                        ]}>
                        <CustomText
                          style={{
                            fontSize: responsiveFontSize(2),
                            color: theme.headingText,
                            marginTop: responsiveFontSize(1.7),
                          }}>
                          {dob}
                        </CustomText>
                      </Pressable>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleConfirm}
                        onCancel={hideDatePicker}
                        maximumDate={moment().subtract(18, 'years').toDate()}
                        minimumDate={moment().subtract(100, 'years').toDate()}
                      />
                    </View>
                    <View style={[styles.inputContainer, {flex: 1}]}>
                      <CustomText
                        style={{
                          fontSize: responsiveFontSize(2),
                          borderColor: isDarkMode ? Colors.Gray : Colors.White,
                          color: theme.headingText,
                        }}>
                        Gender
                      </CustomText>
                      {/* <TextInput
                        // editable={false}
                        // selectTextOnFocus={false}
                        value={gender}
                        placeholderTextColor={theme.subText}
                        style={[
                          styles.inputField,
                          {color: theme.headingText},
                        ]}
                        onChange={setGender}
                        borderColor={isDarkMode ? Colors.Gray : Colors.White}
                        placeholder="Gender"
                      /> */}
                      <DropDownPicker
                        open={openGenderPick}
                        style={[
                          {
                            backgroundColor: 'transparent',
                            borderRadius: 5,
                            borderColor: isDarkMode
                              ? Colors.Gray
                              : Colors.White,
                          },
                        ]}
                        placeholderStyle={{
                          color: theme.text,
                          fontSize: responsiveFontSize(2),
                        }}
                        textStyle={{color: theme.headingText}}
                        dropDownContainerStyle={{
                          borderColor: theme.borderColor,
                          backgroundColor: theme.background,

                          // width: responsiveWidth(41),
                        }}
                        labelStyle={{color: theme.text}}
                        dropDownDirection="TOP"
                        placeholder="Gender"
                        value={selectedGender}
                        items={items}
                        setOpen={setOpenGenderPick}
                        setValue={setSelectedGender}
                        setItems={setItems}
                        ArrowDownIconComponent={({style}) => (
                          <LucideIcon
                            name="chevron-down"
                            size={20}
                            color={theme.borderColor}
                          />
                        )}
                        ArrowUpIconComponent={({style}) => (
                          <LucideIcon
                            name="chevron-up"
                            size={22}
                            color={theme.borderColor}
                          />
                        )}
                      />
                    </View>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={[styles.inputContainer, {flex: 1, marginRight: 10}]}>
                    <CustomText
                      style={{
                        fontSize: responsiveFontSize(2),
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        color: theme.headingText,
                      }}>
                      Height (cm)
                    </CustomText>
                    <TextInput
                      value={height}
                      onChangeText={text =>
                        setHeight(text.replace(/[^0-9]/g, ''))
                      }
                      placeholder="e.g 162"
                      style={[styles.inputField, {color: theme.headingText}]}
                      placeholderTextColor={theme.subText}
                      borderColor={isDarkMode ? Colors.Gray : Colors.White}
                      keyboardType={'numeric'}
                    />
                  </View>
                  <View style={[styles.inputContainer, {flex: 1}]}>
                    <CustomText
                      style={{
                        fontSize: responsiveFontSize(2),
                        borderColor: isDarkMode ? Colors.Gray : Colors.White,
                        color: theme.headingText,
                      }}>
                      Weight (Kg)
                    </CustomText>
                    <TextInput
                      value={weight}
                      onChangeText={text =>
                        setWeight(text.replace(/[^0-9]/g, ''))
                      }
                      keyboardType={'numeric'}
                      placeholderTextColor={theme.subText}
                      style={[styles.inputField, {color: theme.headingText}]}
                      borderColor={isDarkMode ? Colors.Gray : Colors.White}
                      placeholder={'e.g 52'}
                    />
                  </View>
                </View>
              </ScrollView>
            </View>
          </View>
        </ScrollView>
        <View
          className={`px-4 h-auto `}
          style={{
            position: 'absolute',
            height: responsiveHeight(10),
            bottom: 0,
            width: '100%',
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10,
            alignSelf: 'center',
            justifyContent: 'center',
            backgroundColor: theme.glassBackground,
          }}>
          <ButtonLinear
            colors={[Colors.primary, Colors.BlueCrayola]}
            white
            title={'Update'}
            loading={loading}
            disabled={loading}
            onPress={onSubmit}
            style={{
              borderRadius: 4,
              height: responsiveHeight(7),
              width: '100%',
              opacity: loading ? 0.3 : 1,
            }}
          />
        </View>
      </ImageBackground>
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        height={responsiveHeight(20)}
        closeOnPressMask={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.4)',
          },

          draggableIcon: {
            backgroundColor: Colors.Gray,
          },
        }}>
        <View className="pt-3 flex-row items-center px-4 justify-center  gap-x-5">
          <TouchableOpacity
            className="items-center"
            onPress={() => handleImagePicker('camera')}>
            <View
              className="items-center bg-blue-500 p-4 rounded-full  "
              style={{elevation: 4}}>
              <MaterialIcons
                name="camera-alt"
                size={responsiveFontSize(3)}
                color={Colors.White}
              />
            </View>
            <CustomText
              className="mt-2 text-slate-900 font-semibold"
              style={{fontSize: responsiveFontSize(2)}}>
              Camera
            </CustomText>
          </TouchableOpacity>
          <TouchableOpacity
            className="items-center"
            onPress={() => handleImagePicker('gallery')}>
            <View
              className="items-center bg-purple-500 p-4 rounded-full  "
              style={{elevation: 4}}>
              <FontAwesomeIcon
                name="photo"
                size={responsiveFontSize(3)}
                color={Colors.White}
              />
            </View>
            <CustomText
              className="mt-2 text-slate-900 font-semibold"
              style={{fontSize: responsiveFontSize(2)}}>
              Gallery
            </CustomText>
          </TouchableOpacity>
        </View>
      </RBSheet>
      <Toast config={toastConfig} position="top" />
    </PaperProvider>
  );
};

export default EditUserProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    marginTop: 30,
    paddingHorizontal: responsiveWidth(5),
  },
  profileContainerMain: {
    zIndex: 99,
  },
  datePickler: {
    borderWidth: 1,

    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  body: {
    marginTop: responsiveHeight(-3),
    borderRadius: 10,
    marginBottom: responsiveHeight(12),
    flex: 1,
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: responsiveHeight(-7),
  },
  profilePhoto: {
    height: responsiveWidth(25),
    width: responsiveWidth(25),
    borderRadius: responsiveWidth(20),
    borderColor: Colors.Malachite,
    borderWidth: 4,
  },
  input: {
    flex: 1,
    borderRadius: 5,
    borderWidth: 1,
    paddingHorizontal: 10,
    backgroundColor: Colors.White,
    fontSize: responsiveFontSize(2),
    marginLeft: 10,

    justifyContent: 'center',

    alignItems: 'center',
    color: Colors.Gray,
    height: responsiveHeight(7),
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
    flex: 1,
    paddingTop: 20,
  },
  buttonContainer: {
    justifyContent: 'center',
    backgroundColor: Colors.White,
    width: '100%',
  },
  saveButton: {
    backgroundColor: Colors.primary,
    paddingVertical: responsiveHeight(2),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 4,
  },
  otpButton: {
    backgroundColor: Colors.primary,
    paddingVertical: responsiveHeight(1),
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(30),
    marginTop: 10,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 4,
  },
  saveText: {
    color: Colors.White,
    fontSize: responsiveFontSize(2),
  },

  inputPhone: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.White,
    borderRadius: 4,
    height: responsiveHeight(7),
    // marginBottom: 10,
  },
  main: {
    paddingHorizontal: responsiveWidth(5),
    justifyContent: 'space-between',
    paddingBottom: responsiveHeight(3),
    // paddingTop:10
  },
  inputContainer: {
    marginBottom: responsiveHeight(2),
  },
  inputField: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    lineHeight: responsiveFontSize(2.9),
    fontSize: responsiveFontSize(2),
    height: responsiveHeight(7),
  },
  disabledInput: {
    backgroundColor: Colors.lightGray,
  },

  countryCode: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 5,
    height: responsiveHeight(7),
  },
  loginTitle: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    fontFamily: Fonts.SemiBold,
  },
  icon: {
    width: scale(24),
    height: scale(24, true),
  },
  flag: {
    width: scale(34),
    height: scale(22),
  },
  text: {
    color: '#000',
    fontSize: responsiveFontSize(2),
    marginLeft: 7,
    paddingTop: 4,
  },

  mobileText: {
    color: '#000',
    fontSize: responsiveFontSize(2),
    marginLeft: -10,
    marginTop: 4,
  },
});
