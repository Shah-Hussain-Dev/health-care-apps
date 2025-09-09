import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  Alert,
  Platform,
  PermissionsAndroid,
  Text,
  Pressable,
  ImageBackground,
} from 'react-native';
// import Text from 'elements/Text';
// import TextInput from 'elements/TextInput';
import SubtitleItem from 'components/Consults/SubtilteItem';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Add from 'react-native-vector-icons/Ionicons';
import {ICON} from 'images/Icon';
import Theme from 'style/Theme';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {width} from 'configs/Const';
import {Colors, Routes} from 'configs';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';

import {IMAGE} from 'images/Image';
import ModalAddSomeone from 'components/ModalAddSomeone';
import scale from 'utils/scale';
import {dataPerson} from 'type/healthyQuestion';

import {apiCallWithHeader} from 'utils/api/apiCall';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import MiniLoader from 'components/Loader/MiniLoader';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';
import {
  getToastConfig,
  showNotification,
  toastError,
  toastMsg1,
  toastSuccess,
} from 'utils/toastNotification/notifications';
import {
  toastContainerError,
  toastContainerSuccess,
} from 'utils/toastNotification/notifications';
import {getCurrentUser, getItem, setItem} from 'utils/localStorage/asynStorage';
import Phone from 'react-native-vector-icons/FontAwesome';
import Female from 'react-native-vector-icons/MaterialCommunityIcons';
import Male from 'react-native-vector-icons/MaterialCommunityIcons';
import Calender from 'react-native-vector-icons/AntDesign';
import { Modal, PaperProvider, Portal} from 'react-native-paper';
import {AVATAR} from 'images/Avatar';
import Line from 'elements/Layout/Line';
import {PlusIcon} from 'react-native-heroicons/solid';
import Fonts from 'configs/Fonts';
import {currentUserType, membersTypes, profileTypes} from 'type/usersTypes';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { useAppointment } from 'hooks/useAppointment';
import { StackNavigation } from 'navigation';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import RBSheet from 'react-native-raw-bottom-sheet';
import { CustomText } from 'components/Text/CustomText';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import Header from 'components/Header/Header';

const BookAppointmentDetail = memo(() => {
  const {navigate} = useNavigation<StackNavigation>();
  const {params} = useRoute();
  const [currentUser, setCurrentUser] = useState<currentUserType>();
  const [visible, setVisible] = React.useState(false);
  const {theme,isDarkMode} = useTheme()



  const [error, setError] = useState<boolean>(false);

  const [question, setQuestion] = useState<string>('');
  const [usersProfile, setUsersProfile] = useState<profileTypes[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [dataPerson, setDataPerson] = useState<Array<dataPerson>>([]);
  const [selectedPerson, setSelectedPerson] = useState<
  profileTypes
  >();
  const [isSelected, setIsSelected] = useState<boolean>(false);
  const { handleAppointment } = useAppointment();
  const formData = useSelector((state: RootState) => state.appointment.formData);
  const [isNewUserAdded, setIsNewUserAdded] = useState(false);
  const addProfileRef: React.MutableRefObject<any> = useRef<undefined>();
  const showModal = () => {
    addProfileRef.current.open();
  };
  const hideModal = () => {
    addProfileRef.current.close();
    // setSearchQuery('');
  };
  const toastConfig = getToastConfig();
  const onAddSomeone = React.useCallback((item: dataPerson) => {
    dataPerson.pop();
    dataPerson.push(item);
    dataPerson.push({
      id: item.id + 1,
      name: '',
      age: 0,
      height: 0,
      weight: 0,
      date_of_birth: '',
      email: '',
      photo: '',
      relationship: '',
      is_railway_employee: false,
      kiosk_id: 100,
      isAdd: true,
      check: false,
    });
    setDataPerson(dataPerson);
  }, []);


  useFocusEffect(
    useCallback(() => {
      getCurrentProfile();
    getUserProfiles();
    }, [isNewUserAdded])
  );

  
  useEffect(() => {
    if (isNewUserAdded) {
      setIsNewUserAdded(false);
    }
  }, [isNewUserAdded]);
  const getUserProfiles = async () => {
    setLoading(true);
    try {
      const res = await apiCallWithHeader('profiles', 'GET');
      if (res) {
        setUsersProfile(res.data.profiles);
      } else {
        setUsersProfile([]);
      }
    } catch (error) {
      showNotification('error', 'Error', error?.message);
    } finally {
      setLoading(false);
    }
  };
  const containerStyle = {
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  };
  const getCurrentProfile = async () => {
    // const user = await getCurrentUser();
    // setCurrentUser(user);
    // setSelectedPerson({...user, question});
    // setIsSelected(true);                     
  };

  const onChangeQuestion = useCallback(text => {
    setQuestion(text);
  }, []);

  const {setOptions} = useNavigation();

  const onReviewDetails = async () => {
    if (!selectedPerson) {
      setError(true);
      showNotification(
        'error',
        'Error',
        'Please select a person for an Appointment',
      );
      setTimeout(() => setError(false), 5000);
      return;
    }

    if (question === '') {
      setError(true);
      showNotification('error', 'Error', 'Please Enter your Problem.');
      setTimeout(() => setError(false), 5000);
      return;
    }
    if (question) {
      const checkUser = selectedPerson?.is_primary !== undefined && selectedPerson?.is_primary === 0 ? false : true;
      handleAppointment({problem: question, is_primary: checkUser, patient_id: selectedPerson?.id.toString()});
      navigate('BookAppointmentDetailReview', {
        bookingPerson: selectedPerson,
      });
    }
  };

  // useLayoutEffect(() => {
  //   setOptions({
  //     title: null,
  //     headerStyle: {
  //       shadowColor: 'transparent',
  //       elevation: 5,
  //     },
  //     headerBackground: () => (
  //       <View style={{flex: 1, backgroundColor: '#fff',}} />
  //     ),
  //     headerLeft: () => (
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-between',
  //           alignItems: 'center',
  //           // elevation: 5,
  //         }}>
  //         <ButtonIconHeader marginLeft={15} title="Consult Details" />
  //       </View>
  //     ),
  //     headerRight: () => (
  //       <Pressable
  //         className="mr-3 mt-5 "
  //         onPress={showModal}
  //         style={[
  //           styles.addButton,
  //           {
  //             borderColor: Colors.Malachite,
  //             borderWidth: 1,
  //             justifyContent: 'center',
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //           },
  //         ]}>
  //         <PlusIcon size={17} color={Colors.Malachite} />
  //         <Text style={styles.addButtonText}> Add New</Text>
  //       </Pressable>
  //     ),
  //   });
  // });

  const selectProfileForAppointment = profile => {
    setSelectedPerson({...profile, question});
    setIsSelected(true);
  };

  return (
    <ImageBackground
    source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}
    style={{flex:1, }}
    blurRadius={10}
    >
        <Header style={{flexDirection:'row',justifyContent:'space-between' ,marginLeft:15,marginTop:responsiveHeight(4)}}  title='Select Patient' tintColor={theme.headingText} titleColor={theme.headingText} borderColor={theme.headingText} >
        <Pressable
          className="mr-3 mt-5 "
          onPress={showModal}
          style={[
            styles.addButton,
            {
              borderColor: Colors.Malachite,
              borderWidth: 1,
              justifyContent: 'center',
              flexDirection: 'row',
              alignItems: 'center',
            },
          ]}>
          <PlusIcon size={17} color={Colors.Malachite} />
          <Text style={styles.addButtonText}> Add New</Text>
        </Pressable>
        </Header>
        <ScrollView  style={styles.container}>
          <ScrollView horizontal scrollEventThrottle={14} showsHorizontalScrollIndicator={false} className="gap-4 my-2 ml-2 mr-4 " contentContainerStyle={{alignItems:'center',justifyContent:'center'}}>
              {!loading ? (
                usersProfile.length === 0 ? null : (
                  usersProfile?.map((item, index) => (
                    <Pressable
                      key={index}
                      onPress={() => selectProfileForAppointment(item)}
                      className={`  justify-between  py-4 rounded-md my-4 px-4 `}
                      style={{
                        // elevation: 4,
                        width:responsiveWidth(34),
                        borderBottomWidth: item?.id === selectedPerson?.id ? 4 : 0,
                        borderColor: theme.borderTransparent,
                        backgroundColor:theme.glassBackground
                      }}>
                      <View className="">
                        <View
                          // key={index}
                          className="justify-center self-center items-center "
                          >
                          {/* {item.icon} */}
                          { item?.image_url && item?.image_url !== null ? (
                        <AvatarComponent
                          imageSource={{uri:  item?.image_url}} // Provide the image source here
                          size={responsiveWidth(22)}
                          borderRadius={responsiveWidth(13)}
                        />
                      ) : (
                        <AvatarComponent
                          name={item?.name}
                          size={responsiveWidth(20)}
                        />
                       )}
                        </View>
                        <View className=' justify-center items-center mt-2' >
                          <CustomText
                            style={{fontSize:responsiveFontSize(1.5),color:theme.headingText}}

                           >
                            {item?.name }
                          </CustomText>
                          {/* <CustomText
                            className="text-slate-500 my-1"
                            style={{
                              fontFamily: Fonts.Regular,
                              fontSize: responsiveFontSize(1.6),
                             
                            }}>

                            <Calender
                              name="calendar"
                              size={responsiveFontSize(2)}
                              color={Colors.Gray}
                            />{' '}
                            { item?.age && `${item?.age}y`} 
                           
                          </CustomText> */}
                            <CustomText style={{fontSize:responsiveFontSize(1.6),color:theme.subText}}  >
                           
                            {!item?.gender ||
                            item?.gender.toLowerCase() === 'male'
                              ? 'Male'
                              : 'Female'}
                           
                            </CustomText>
                        </View>
                      </View>
                      {/* <View className='absolute top-2 right-2'>
                          {item?.id === selectedPerson?.id && (
                           <MaterialIcons
                           name={'check-circle'}
                           size={24}
                           color={Colors.primary}
                         />
                          )}
                        </View> */}
                    </Pressable>
                  ))
                )
              ) : (
                <View className=" self-center items-center justify-center w-full">
                  <CustomText className="text-center " style={{color:theme.headingText}}>
                    Loading Profiles
                  </CustomText>
                  <MiniLoader />
                </View>
              )}
         
          </ScrollView>

          <Line />
          <View style={styles.frameAddsomeone}>
          <View
                    style={[
                      styles.inputContainer,
                      {
                        marginBottom: responsiveHeight(8),
                        height: responsiveHeight(25),
                      },
                    ]}>
                    <Text style={styles.label}>Write your problem</Text>
                    <TextInput
                      value={question}
                      style={[
                        styles.inputStyle,
                        {
                          height: '100%',
                          backgroundColor: theme.background,
                          textAlignVertical: 'top',
                          color:theme.text,
                          // borderColor: Colors.borderColor,
                        },
                      ]}
                      multiline
                      editable
                      onChangeText={onChangeQuestion}
                    />
                  </View>
          </View>
        </ScrollView>

        <View
          className={`justify-center   pb-3 `}
          style={{
          backgroundColor:theme.glassBackground,
            borderTopEndRadius: 10,
            borderTopStartRadius: 10,
         
          }}>
          <View className="flex-row items-center justify-center py-2 gap-2">
            <Image source={ICON.security} style={{tintColor: Colors.Gray}} />
            <CustomText
              style={{fontSize: responsiveFontSize(1.5),color:theme.text}}>
              You details will remain 100% private and secure
            </CustomText>
          </View>
          <ButtonLinear
            onPress={onReviewDetails}
            colors={[Colors.primary,Colors.BlueCrayola]}
            white
            title="Continue"
            style={{borderRadius: 50, marginHorizontal: 20, elevation: 4}}
          />
        </View>

        <Toast position="bottom" config={toastConfig} />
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
              borderTopRightRadius:20,
              borderTopLeftRadius:20,
              // marginBottom: 8,
              // width: '97%',
              alignSelf: 'center',
            },
          }}>
          <View style={{padding: 16, marginTop: 20}}>
                <ModalAddSomeone
                  close={hideModal}
                  open={showModal}
                  setIsNewUserAdded={setIsNewUserAdded}
                />
            </View>
        </RBSheet>

    </ImageBackground>
  );
});

export default BookAppointmentDetail;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#fff',
    paddingBottom: responsiveHeight(10),
    paddingTop: 10,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: responsiveHeight(20),
  },
  frameAddsomeone: {
    paddingHorizontal: responsiveWidth(3),
    borderBottomLeftRadius: scale(16),
    borderBottomRightRadius: scale(16),
    marginTop: 10,
  },
  frameTouch: {
    width: responsiveWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: responsiveHeight(1),
  },
  touch2: {
    width: responsiveWidth(14),
    height: responsiveWidth(14),
    borderRadius: responsiveWidth(9),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dedede',
  },

  buttonBottom: {
    position: 'absolute',
    bottom: 0,
    paddingBottom: getBottomSpace() + 16,
    paddingTop: 13,
    width: width,
    paddingHorizontal: 24,
  },
  textBottom: {
    ...Theme.flexRowCenter,
    marginBottom: 12,
  },
  addButton: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 50,
  },
  addButtonText: {
    color: Colors.Malachite,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.Regular,
  },
  gender: {
    ...Theme.flexRow,
    marginTop: 24,
  },
  maleCheck: {
    marginLeft: 14,
    marginRight: 46,
    ...Theme.flexRow,
  },

  additionalInformation: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.WhiteSmoke,
  },
  showIcon: {
    backgroundColor: Colors.DodgerBlue,
    borderRadius: 4,
    padding: 4,
  },
  inputContainer: {
    marginVertical: responsiveHeight(1),
    flex: 1,
    marginHorizontal: scale(6),
  },
  inputStyle: {

    paddingHorizontal: responsiveWidth(3),
    borderRadius: 6,
    fontSize: responsiveFontSize(1.6),

  },
  inputStyleError: {
    backgroundColor: '#fff',
    borderColor: Colors.RedNeonFuchsia,
    borderWidth: 1,
    paddingHorizontal: responsiveWidth(3),
    borderRadius: 6,
    color: Colors.Dark,
    fontSize: responsiveFontSize(2),
  },

  label: {
    fontWeight: '600',
    fontSize: responsiveFontSize(1.5),
    marginBottom: responsiveHeight(1),
    color: Colors.Black,
  },
  labelError: {
    color: Colors.Red,
    fontWeight: '600',
    fontSize: responsiveFontSize(2),
    marginBottom: responsiveHeight(1),
  },
});
