import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import Header from 'components/Header/Header';
import ListLoader from 'components/LoadingShimmer/ListLoader';
import ModalAddSomeone from 'components/ModalAddSomeone';
import NotFound from 'components/NotFound/NotFound';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  View
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import {
  EnvelopeIcon,
  PlusCircleIcon
} from 'react-native-heroicons/outline';
import LinearGradient from 'react-native-linear-gradient';
import { PaperProvider } from 'react-native-paper';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Calender from 'react-native-vector-icons/AntDesign';
import {
  default as Female,
  default as Male,
} from 'react-native-vector-icons/MaterialCommunityIcons';
import { membersTypes } from 'type/usersTypes';
import { apiCallWithHeader } from 'utils/api/apiCall';

const FamilyMembersAccount = () => {
  // useCustomHeader('Family Members');
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const [loading, setLoading] = useState<boolean>(false);
  const [userList, setUsersList] = useState<membersTypes[]>([]);
  const [visible, setVisible] = useState<boolean>(false);
  const [isNewUserAdded, setIsNewUserAdded] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editedUser, setEditedUser] = useState<membersTypes>();
  useFocusEffect(
    useCallback(() => {
      getUserProfiles();
    }, [isNewUserAdded]),
  );


  const addProfileRef: React.MutableRefObject<any> = useRef<RBSheet>();
  const showModal = () => {
    addProfileRef.current.open();
  };
  const hideModal = () => {
    addProfileRef.current.close();
    // setSearchQuery('');
  };
  useEffect(() => {
    if (isNewUserAdded) {
      setIsNewUserAdded(false);
    }
  }, [isNewUserAdded]);
  const containerStyle = {
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  };
  const getUserProfiles = async () => {
    try {
      setLoading(true);
      const res = await apiCallWithHeader('profiles', 'GET');
      if (res.data.profiles) {
        // let filterUser = res.data.profiles.filter(user=> user?.is_primary == false)
        setUsersList(res.data.profiles);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  // console.log("userList", JSON.stringify(userList, null, 2));
  const renderItem = ({item}: any) => {
    return (
      <Pressable
        className={`${theme.bgClass}`}
        onPress={() => {
          setEditedUser(item);
          showModal();
          setIsEdit(true);
        }}
        style={[
          styles.cardModal,
          {borderWidth: 1, borderColor: theme.borderColor},
        ]}>
        <View className="h-full items-center" style={{flex: 0.5, borderRadius: 50}}>
          {item?.photo ? (
            <Image
              source={{uri: item?.photo}}
              style={{
                height: responsiveWidth(25),
                width: responsiveWidth(25),
                borderRadius: 50,
                alignSelf:'center'
              }}
            />
          ) : (
            <AvatarComponent
              name={item?.name}
              size={responsiveWidth(25)}
              backgroundColor={Colors.primary}
              style={{
                height: responsiveWidth(25),
                width: responsiveWidth(25),
                borderRadius: responsiveWidth(25),
              }}
            />
          )}
        </View>
        <View style={styles.cardContent}>
          <View>
            {item?.name ? (
              <CustomText 
                className="ml-1"
                style={{
                  fontSize: responsiveFontSize(1.9),
                  fontWeight: 'bold',
                  color: theme.headingText,
                }}>
                {item?.name}
              </CustomText>
            ) : null}

            {item?.email ? (
              <View className="flex-row items-center mt-1 ">
                <View
                  className="  items-center h-6 w-6 justify-center shadow  rounded-full  "
                  // style={{backgroundColor: Colors.Gray}}
                >
                  <EnvelopeIcon
                    size={responsiveFontSize(2)}
                    color={Colors.Gray}
                  />
                </View>
                <CustomText
                  variant="small"
                  fontWeight="regular"
                  style={{marginLeft: 5, marginTop: 3, color: theme.subText}}>
                  {item?.email}
                </CustomText>
                {/* <Text className='ml-1' style={{color:Colors.Dark}} >{item?.age && `${item?.age}y`} |{' '}</Text> */}
              </View>
            ) : null}
            <View className="flex-row items-center  mt-1">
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
        </View>
      </Pressable>
    );
  };
 
  return (
    <PaperProvider>
      <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1, paddingBottom: responsiveHeight(5),paddingTop: responsiveHeight(7)}}
        blurRadius={10}
        className="  ">
        <Header
          title={t('navigation.family_members')}
          tintColor={theme.headingText}
          titleColor={theme.headingText}
          borderColor={theme.headingText}
          style={{paddingHorizontal: 16,}}
        />
        {userList && userList?.length > 0 ? (
          <View
            style={{
              position: 'absolute',
              bottom: responsiveHeight(1.3),
              right: 16,
              elevation: 10,
              zIndex: 2,
            }}>
            <Pressable style={{elevation: 10}} onPress={() => {
                          setEditedUser(null);
                          showModal();
                          setIsEdit(false);
                        }}>
              <LinearGradient
                style={styles.floatingButton}
                colors={['#199dd5', '#4bae95', '#74bc62', '#8ec540']}>
                <PlusCircleIcon size={responsiveWidth(15)} color={'white'} />
              </LinearGradient>
            </Pressable>
          </View>
        ) : null}
        <View className="flex-1">
          <View className="mx-4 mt-4">
            {loading ? (
              <View>
                <ListLoader
                  item={7}
                  imageSize={responsiveHeight(13)}
                  imageStyle={{borderRadius: 15}}
                  textShimmerCount={3}
                  textShimmerStyle={{height: 20}}
                  cardStyle={{borderRadius: 12}}
                  // cardContentStyle={{ padding: 20 }}
                  textShimmerContainerStyle={{marginLeft: 20}}
                />
              </View>
            ) : (
              <FlatList
                showsVerticalScrollIndicator={false}
                data={userList}
                renderItem={renderItem}
                maxToRenderPerBatch={10}
                initialNumToRender={10}
                keyExtractor={(item, index) => item.id.toString()}
                ListEmptyComponent={() => (
                  <View style={{height: responsiveHeight(70)}}>
                    <NotFound
                      onPress={showModal}
                      borderRadius={50}
                      title="No Member Found.!"
                      subTitle="You have not added any family member yet. Please add a member."
                      btnEnable={true}
                      btnTitle="Add New"
                      btnColor={Colors.Malachite}
                      btnBorder={Colors.Malachite}
                      style={{borderRadius: 30}}
                    />
                  </View>
                )}
              />
            )}
          </View>
        </View>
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
    </PaperProvider>
  );
};

export default FamilyMembersAccount;

const styles = StyleSheet.create({
  floatingButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(15),
    bottom: responsiveHeight(1.3),
    height: responsiveWidth(15),
    zIndex: 99,
    // backgroundColor: Colors.secondary,
    borderRadius: responsiveWidth(9),
  },
  cardContent: {
    marginLeft: 10,
    flex: 1,
  },
  cardModal: {
    width: '97%',
    borderRadius: 12,

    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 10,
    marginTop: 10,
    zIndex: 1,
    alignSelf: 'center',
  },
  contentLabel: {
    fontSize: 16,
    color: Colors.Dark,
    fontWeight: 'bold',
    fontFamily: Fonts.Regular,
  },
  subLabel: {
    color: Colors.Gray,
  },
});
