import {
  ActivityIndicator,
  Image,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ImageBackground,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {Colors} from 'configs';
import {customStyles, MEDICAL_SERVICES} from 'configs/Const';

import {ICON} from 'images/Icon';
import Fonts from 'configs/Fonts';
import {PaperProvider, Searchbar} from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RBSheet from 'react-native-raw-bottom-sheet';
import {getCurrentUser} from 'utils/localStorage/asynStorage';
import {useNavigation} from '@react-navigation/native';
import Loader from 'components/Loader/Loader';

import {ChevronDownIcon, ChevronUpIcon} from 'react-native-heroicons/solid';
import axios from 'axios';
import {currentUserType, membersTypes} from 'type/usersTypes';
import {apiCallWithHeader} from 'utils/api/apiCall';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import NoDataFound from 'components/NotFound/NoDataFound';
import {StackNavigation} from 'navigation';
import {useDispatch} from 'react-redux';
import {switchUser} from 'redux/reducers/currentUserSlice';
import HealthATMServicesList from 'components/CategoryList/HealthATMServicesList';

import FeatherIcon from 'react-native-vector-icons/Feather';
import {IMAGE} from 'images/Image';
import HeaderGradient from 'components/HeaderGradient/HeaderGradient';
import {CustomText} from 'components/Text/CustomText';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import GradientContainer from 'components/GradientContainer/GradientContainer';
import useLoadTheme from 'hooks/useLoadTheme';
import useCustomHeader from 'hooks/useCustomHeader';
import {ThemeProp, useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import FastImage from 'react-native-fast-image';
import { useTranslation } from 'react-i18next';
type ReportType = {
  name: string;
  id: number;
  type: string;
  icon: string;
  subHeading: string;
};

const reportData: ReportType[] = [
  {
    name: 'Health Insights',
    id: 1,
    icon: IMAGE.health_report,
    subHeading: 'See your detailed Health Report.',
    type: 'Health Reports',
  },
  {
    name: 'All Reports',
    id: 2,
    icon: IMAGE.all_report,
    subHeading: 'See all your reports generated on our Health ATM.',
    type: 'all',
  },
  // {
  //   name: 'Prescription Reports',
  //   id: 3,
  //   icon: IMAGE.prescription_report,
  //   subHeading: 'Click to view your Prescription Reports anytime.',
  //   type: 'prescription',
  // },
  // {
  //   name: 'Dermascope',
  //   id: 5,
  //   icon: ICON.DermaIcon,
  //   subHeading: 'You can view your Dermascope and  Uploaded reports here.',
  //   type: 'DERMASCOPE',
  // },
  // {
  //   name: 'Otoscope',
  //   id: 6,
  //   icon: ICON.otoScopeIcon,
  //   subHeading: 'You can view your  Otoscope and  Uploaded reports here.',
  //   type: 'OTOSCOPE',
  // },
];


const MyRecordType = () => {
  const [usersList, setUsersList] = useState<any[]>([]);
  const {t} = useTranslation();
  const [selectedUser, setSelectedUser] = useState<
    membersTypes | currentUserType
  >();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterUser, setFilterUser] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<currentUserType>();
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const {navigate} = useNavigation<StackNavigation>();
  const styles = createStyles(theme);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [miniLoader, setMiniLoader] = useState<boolean>(false);
  const refRBSheet: React.MutableRefObject<any> = useRef<undefined>();
  useEffect(() => {
    getCurrentUserData();
  }, []);

  const dispatch = useDispatch();
  const getUserProfiles = async (): Promise<void> => {
    try {
      setMiniLoader(true);
      const res = await apiCallWithHeader('profiles', 'GET');
      setUsersList(res.data.profiles);
    } catch (error) {
    } finally {
      setMiniLoader(false);
    }
  };

 
  useCustomHeader('My Reports');

  const getCurrentUserData = async (): Promise<void> => {
    const user = await getCurrentUser();
    setCurrentUser(user);
    dispatch(switchUser(user));
    setSelectedUser({...user});
  };
  const showModal = (): void => {
    refRBSheet.current.open();
    getUserProfiles();
  };
  const hideModal = (): void => {
    refRBSheet.current.close();
    setSearchQuery('');
  };
  
  useEffect(() => {
    const filteredData = usersList.filter(
      item =>
        item?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.first_name?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    // Update the data to show the filtered results
    setFilterUser(filteredData);
  }, [searchQuery, usersList]);

  const showReportData = (item: ReportType): void => {
    if (item.id == 1) {
      // navigate('BasicHealthList',{userId: selectedUser?.user_id})
      navigate('ShowReport', {source: 'records_screen', user: selectedUser});
    } else if (item.id == 2) {
      navigate('AllReports', {data: selectedUser});
    } else if (item.id == 3) {
      navigate('PrescriptionReports', {data: selectedUser});
    }
  };


  const renderItem = ({item}: any) => {
    
    return (
      <TouchableOpacity
        style={[styles.cardModal, {borderColor: theme.borderTransparent,backgroundColor:theme.glassBackground}]}
      
        onPress={() => {
          setSelectedUser(item);
          dispatch(switchUser(item));
          hideModal();
        }}>
        <View>
          {item?.photo ? (
            <AvatarComponent
              imageSource={{uri: item?.photo}}
              size={responsiveWidth(15)}
              style={{borderRadius: responsiveWidth(15)}}
              borderColor={Colors.borderColor}
              borderWidth={2}
            />
          ) : (
            <AvatarComponent
              name={item?.name || item?.full_name}
              style={{borderRadius: responsiveWidth(13)}}
              size={responsiveWidth(13)}
              backgroundColor={Colors.primary}
            />
          )}
        </View>
        <View style={styles.cardContent}>
          <CustomText style={[styles.contentLabel, {color: theme.headingText}]}>
            {item?.name || item?.full_name}
          </CustomText>
          <CustomText
            style={[
              styles.subLabel,
              {color: theme.subText, fontSize: responsiveFontSize(1.5)},
            ]}>
            {item?.gender === 0 || item?.gender?.toLowerCase() === 'male'
              ? 'Male'
              : 'Female'}
          </CustomText>
        </View>
      </TouchableOpacity>
    );
  };



  return (
    <ImageBackground
      blurRadius={10}
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{flex: 1, paddingBottom: responsiveHeight(5)}}>
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
      <View
        style={{
          alignItems: 'flex-start',
          paddingVertical: 10,
          marginTop: 10,
          elevation: 5,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <ButtonIconHeader
          title={t("navigation.my_reports")}
          marginLeft={15}
          tintColor={theme.headingText}
          titleColor={theme.headingText}
          borderColor={theme.headingText}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.cardContainer}>
            {reportData?.map(item => (
              <TouchableOpacity
                activeOpacity={0}
                style={styles.card}
              
                key={item.id}
                onPress={() => showReportData(item)}>
                <View className="absolute top-2 right-2">
                  <FeatherIcon name="arrow-up-right" size={20} color={'gray'} />
                </View>
                <View style={styles.iconContainer}>
                <FastImage source={item.icon} style={styles.reportIcon}  resizeMode={FastImage.resizeMode.contain}/>
                </View>
                <View style={styles.cardContent}>
                  <CustomText
                    variant="normal"
                    fontWeight="semibold"
                    style={[styles.contentLabel, {color: theme.headingText}]}>
                    {item.name}
                  </CustomText>
                  <CustomText
                    variant="normal"
                    style={[styles.subHeading, {color: theme.subText}]}>
                    {item.subHeading}
                  </CustomText>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <View
       
        style={{
          marginRight: 20,
          position: 'absolute',
          paddingVertical: responsiveHeight(1.5),
          paddingHorizontal: 20,
          width: '100%',
          bottom: 0,
          borderWidth: 1,
          borderColor: theme.borderTransparent,
          backgroundColor: theme.glassBackground,
          borderTopLeftRadius: customStyles.borderRadiusLayout,
          borderTopRightRadius: customStyles.borderRadiusLayout,
        }}>
        <TouchableOpacity
          onPress={() => {
            showModal();
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: 20,
            justifyContent: 'space-between',
            paddingVertical: 5,
            width: '100%',
          }}>
          <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              borderRadius: 60,
              borderColor: Colors.White,
            }}>
            {selectedUser?.photo ? (
              <AvatarComponent
                imageSource={{uri: selectedUser?.photo}} // Provide the image source here
                size={responsiveWidth(12)}
                borderColor={Colors.borderColor}
                borderWidth={2}
              />
            ) : (
              <AvatarComponent
                name={selectedUser?.name}
                size={responsiveWidth(12)}
                style={{
                  backgroundColor: Colors.primary,
                  borderRadius: 100,
                  borderWidth: 2,
                  borderColor: Colors.White,
                }}
              />
            )}
            <View
              style={{
                alignItems: 'center',
                marginLeft: 10,
                justifyContent: 'space-between',
              }}>
              <Text style={[styles.userName, {color: theme.headingText}]}>
                {selectedUser?.name}
              </Text>
            </View>
          </View>
          <View className="ml-2">
            {isModalOpen ? (
              <ChevronUpIcon
                color={theme.headingText}
                size={20}
                style={{marginTop: 1}}
              />
            ) : (
              <ChevronDownIcon
                size={20}
                color={theme.headingText}
                style={{marginTop: 1}}
              />
            )}
          </View>
        </TouchableOpacity>
      </View>
      <RBSheet
        ref={refRBSheet}
        animationType="slide"
        height={responsiveHeight(70)}
        closeOnDragDown={true}
        closeOnPressMask={true}
        closeOnPressBack={true}
        onOpen={() => setIsModalOpen(true)}
        onClose={() => setIsModalOpen(false)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
          container: {
            elevation: 20,
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            // marginBottom: 8,
            // width: '97%',
            backgroundColor: theme.background,
            borderColor: theme.borderTransparent,
            borderWidth: 1,
            alignSelf: 'center',
          },
        }}>
        <ImageBackground
          blurRadius={10}
          source={
            isDarkMode
              ? BACKGROUND_IMAGE.bg_full_black
              : BACKGROUND_IMAGE.light_b_1
          }
          style={{flex: 1, padding: 16}}>
          <CustomText
            style={{
              color: theme.headingText,
              fontSize: responsiveFontSize(2),
              textAlign: 'center',
              marginBottom: 18,
            }}>
            Select User
          </CustomText>
          <Searchbar
            inputStyle={{color: theme.headingText, fontSize: responsiveFontSize(2)}}
            placeholder="Search"
            placeholderTextColor={theme.headingText}
            onChangeText={text => setSearchQuery(text)}
            style={styles.searchInput}
            value={searchQuery}
            iconColor={theme.headingText}
          />
          {!miniLoader ? (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={filterUser} // Use the filtered data here
              renderItem={renderItem}
              keyExtractor={(item, index) => item.id.toString()}
              maxToRenderPerBatch={10}
              ListEmptyComponent={() => <NoDataFound title="No User found." />}
            />
          ) : (
            <View
              style={{
                height: 250,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <ActivityIndicator size={'large'} />
            </View>
          )}
        </ImageBackground>
      </RBSheet>
      <Loader loading={miniLoader} />
    </ImageBackground>
  );
};

const createStyles =(theme:ThemeProp)=>
 StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    textAlign: 'left',
    fontSize: 20,
    color: Colors.Dark,
    fontFamily: Fonts.SemiBold,
  },
  userName: {
    fontSize: responsiveFontSize(2),
    color: Colors.White,
    fontFamily: Fonts.SemiBold,
    lineHeight: responsiveFontSize(2.9),
  },
  subHeading: {
    fontSize: responsiveFontSize(1.4),
  },
  searchInput: {
    marginBottom: 16,
    backgroundColor: theme.glassBackground,
    color: Colors.Dark,
    borderWidth: 1,
    borderColor: theme.borderTransparent,
  },
  cardContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  selectButton: {
    padding: 10,
    backgroundColor: Colors.DarkJungleGreenOpacity,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  card: {
    // backgroundColor: Colors.White,
    width: '100%',
    borderRadius: 10,
    backgroundColor: theme.glassBackground,
    borderWidth: 1,
    borderColor:theme.borderTransparent,
    height: responsiveHeight(15),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 15,
    marginBottom: 20,
  },
  cardModal: {
    width: '97%',
    borderRadius: 10,
    // borderLeftColor:theme?.primaryColor,
    borderWidth: 1,

    // height: 80,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 15,
    paddingVertical: 20,
    marginBottom: 20,
    alignSelf: 'center',
  },
  reportIcon: {
    height: '100%',
    width: '100%',
    // tintColor: Colors.primary,
    resizeMode: 'contain',
  },
  iconContainer: {
    // backgroundColor: Colors.lightPrimary,
    borderRadius: 100,
    height: responsiveWidth(25),
    width: responsiveWidth(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    height: 50,
    width: 50,
    borderRadius: 30,
  },
  cardContent: {
    marginLeft: 20,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flex: 1,
  },
  contentLabel: {
    fontSize: responsiveFontSize(1.8),

    // fontWeight: 'semibold',
    fontFamily: Fonts.Regular,
  },
  subLabel: {
    color: Colors.Gray,
  },
});

export default MyRecordType;
