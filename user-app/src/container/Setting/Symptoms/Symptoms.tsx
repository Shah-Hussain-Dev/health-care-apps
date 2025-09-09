import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import axios from 'axios';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import Header from 'components/Header/Header';
import MiniLoader from 'components/Loader/MiniLoader';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import { ChevronLeftIcon } from 'react-native-heroicons/solid';
import {
  ADD_HEALTH_INTEREST,
  GET_USER_HEALTH_INTEREST,
  HEALTH_INTEREST_TAGS,
} from 'configs/Const';
import Fonts from 'configs/Fonts';
import {useTheme} from 'configs/theme/ThemeProvider';
import { use } from 'i18next';
import { ICON } from 'images/Icon';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {StackNavigation} from 'navigation';
import React, {memo, useEffect, useState} from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import LinearGradient from 'react-native-linear-gradient';
import {Searchbar} from 'react-native-paper';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenWidth,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import ShimmerPlaceholder, { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import Toast from 'react-native-toast-message';
import {SymptomsType} from 'type/symptomsType';
import keyExtractor from 'utils/keyExtractor';
import {getItem, setItem} from 'utils/localStorage/asynStorage';
import {Symptom} from 'utils/localStorage/symptomService';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient)
type Props = {};
const ShimmerItem = () => {
  return (
    <LinearGradient
      colors={['#f3f3f3', '#e0e0e0']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={{
        width: responsiveWidth(28),
        borderRadius: 20,
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
      }}>
      {/* Icon shimmer */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: responsiveHeight(8),
          height: responsiveHeight(8),
          borderRadius: 50,
          marginBottom: 8,
        }}
      />
      {/* Text shimmer */}
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={{
          width: responsiveWidth(20),
          height: responsiveHeight(2.2),
          borderRadius: 5,
        }}
      />
    </LinearGradient>
  );
};
const Symptoms = (props: Props) => {
  const navigation = useNavigation<StackNavigation>();
  const {navigate} = navigation;
  const {t} = useTranslation();
  const {theme, isDarkMode} = useTheme();
  const {params} = useRoute();
  const [symptomsList, setSymptomsList] = useState<SymptomsType[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [userInterests, setUserInterests] = useState<[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isOldData, setIsOldData] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState([]);
  const [oldData, setOldData] = useState<SymptomsType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [isBlurred, setIsBlurred] = useState(false);
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        if (params?.name === 'login' ) {
        return true; // Prevent default back
      }
      if (params?.name === 'accounts' ) {
        navigation.navigate("MainTab"); // Always go to SettingStack
        return true; // Prevent default back
      }
      return false; // Default behavior for other cases
    };

      // Add the back button listener only when the Home screen is focused
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButton,
      );

      // Remove the back button listener when leaving the Home screen
      return () => backHandler.remove();
    }, [navigation, params?.name]),
  );

  useEffect(() => {
    const getHealthInterestTags = async () => {
      try {
        setLoading(true);
        const response = await axios.get(HEALTH_INTEREST_TAGS);
        let result = response.data;
        // console.log('result', JSON.stringify(result.data.tags));
        if (result.status) {
                  const sortedData =  result.data.tags.sort((a, b) =>
                a.hi_name.localeCompare(b.hi_name)
              )
          setSymptomsList(sortedData);
          setOldData(sortedData);
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    const getUserHealthInterest = async () => {
      try {
        let token = await getItem('token');
        const response = await axios.get(GET_USER_HEALTH_INTEREST, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        let result = response?.data;
        if (result?.status) {
          setUserInterests(result.data.healthInterests);
          // If health interests are found, split the hi_id and set selectedSymptoms
          const hiIdArray = result.data.healthInterests?.hi_id
            ?.split(',')
            .map(Number);
          setSelectedSymptoms(hiIdArray.map(id => ({id, name: ''})));
        }
      } catch (error) {}
    };

    getUserHealthInterest();
    getHealthInterestTags();
  }, []);

  const toastConfig = getToastConfig();
  const handleToggleSymptom = item => {
    const existingIndex = selectedSymptoms.findIndex(s => s.id === item.hi_id);

    if (existingIndex !== -1) {
      // Item is already selected, remove it
      const updatedSymptoms = [...selectedSymptoms];
      updatedSymptoms.splice(existingIndex, 1);
      setSelectedSymptoms(updatedSymptoms);
    } else {
      // Item is not selected, add it
      setSelectedSymptoms([
        ...selectedSymptoms,
        {id: item?.hi_id, name: item?.hi_name},
      ]);
    }
  };

  const renderItem = ({item}) => {
    const isSelected = selectedSymptoms.some(s => s.id === item.hi_id);
    let colors = isSelected ? ['#007BFF', '#00BFFF'] : ['#fff', '#dedede'];
    return (
      <LinearGradient
        className="rounded-lg mb-2"
        colors={colors}
        style={[
          {
            borderColor: isSelected ? Colors.White : Colors.borderColor,
            // width: responsiveWidth(40),
            flex: 1,
            elevation: 2,
          },
        ]}>
        <TouchableOpacity
          onPress={() => handleToggleSymptom(item)}
          className="rounded-lg items-center  py-3 px-2 flex-1  min-h-[70]  justify-center">
          {/* <Image source={{uri: item?.image}} /> */}
          <CustomText
            className="text-slate-500"
            style={{
              fontSize: responsiveFontSize(1.9),
              color: isSelected ? Colors.White : Colors.Gray,
            }}>
            {item?.hi_name}
          </CustomText>
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  const handleAdd = async (type: string) => {
    try {
      setSubmitting(true)
      const selectedIds = selectedSymptoms.map(item => item.id);
      const userInterestIds = userInterests?.hi_id
        ? userInterests.hi_id.split(',').map(Number)
        : [];

      // Check if the arrays contain the same elements
      const arraysAreEqual =
        JSON.stringify(selectedIds.sort()) ===
        JSON.stringify(userInterestIds.sort());

      if (arraysAreEqual) {
        // ToastAndroid.show('No new item to update.', ToastAndroid.SHORT);
        // if (type === 'add') {
        //   setItem('healthInterest', '1');
        //   navigate('MainTab');
        // } else {
        //   showNotification('info', 'Warning', 'No new item to update');
        // }
         setItem('healthInterest', '1');
          navigate('MainTab');
      } else {
        // If arrays are not equal, proceed with the update
        const token = await getItem('token');
        const response = await axios.post(
          ADD_HEALTH_INTEREST,
          {hi_id: JSON.stringify(selectedIds)}, // <-- Change this line to selectedIds
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        let result = response.data;
        if (result.status) {
          showNotification('success', 'Success', 'Health Interest added!');
          setTimeout(() => {
            navigate('MainTab');
            setItem('healthInterest', '1');
          }, 2800);
        } else {
          showNotification('error', 'Error', result.message);
          showNotification('error', 'Error', 'Not Added');
        }
      }
    } catch (error) {
      if (error.response) {
        // console.log('Response data:', error.response.data);
      }
    }finally{
       setSubmitting(false)
    }
  };

  const filterData = text => {
    setSearchQuery(text);
    if (text === '') {
      setSymptomsList(oldData);
      setSearchResults([]);
    } else {
      const filtered = oldData?.filter(item => {
        const lowerText = text.toLowerCase();
        return item?.hi_name.toLowerCase().includes(lowerText);
      });
      setSymptomsList(filtered);
      setSearchResults(filtered);
    }
  };
  const handleClear = () => {
    setSearchQuery('');
    setSymptomsList(oldData);
    setSearchResults([]);
    Keyboard.dismiss();
  };

  const onSkip = () => {
    navigate('MainTab');
    setItem('healthInterest', '1');
  };

  // console.log('symptomsList', JSON.stringify(symptomsList));
  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{flex: 1, paddingTop: getStatusBarHeight() + 10}}
      blurRadius={10}
      className="">
      <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
      <View className="mt-2 flex-1"> 
        {/* Header */}
        {params?.name === 'accounts' ? (
          <View style={styles.header}>
            <Pressable onPress={() => {
                navigation.navigate("MainTab");
              }} style={{  alignItems:'center',justifyContent:'center',  width: responsiveScreenWidth(10),
                height: responsiveScreenWidth(10),
                borderRadius: 50,
                borderWidth: 1,
                borderColor:theme.headingText
                }}>
                <ChevronLeftIcon size={20} color={theme.headingText}/>
            </Pressable>
            <CustomText>{t('screens.health_interest.header_title')}</CustomText>
          </View>
        ) : <View className='px-5 flex-row justify-between items-center '>
          <View>
             <CustomText style={{
            fontSize: responsiveFontSize(2.5),
            color: theme.headingText,
            }}>
            {t('screens.health_interest.header_title')}
          </CustomText>
          </View>
          <View >
            <CustomText onPress={onSkip} style={{
            fontSize: responsiveFontSize(2),
            color: Colors.primary,
            textAlign: 'right',
            marginTop: responsiveHeight(0.1),
          }}>
           {t('screens.health_interest.skip')}
          </CustomText>
          </View>
        </View>}

        <View className="px-4 mt-4" style={{height: responsiveHeight(92)}}>
          <Searchbar
            placeholder={t('screens.health_interest.place_holder')}
            placeholderTextColor={theme.headingText}
            onClearIconPress={handleClear}
            onChangeText={text => {
              filterData(text);
            }}
            value={searchQuery}
            inputStyle={{
              fontFamily: Fonts.Regular,
              fontSize: responsiveFontSize(2),
              color: theme.headingText,
              paddingVertical: 0,
            }}
            spellCheck={true}
            autoCorrect={true}
            style={{backgroundColor: theme.glassBackground, width: '100%'}} 
            className="mb-6 rounded-full"
            iconColor={theme.subText}
            selectionColor={Colors.primary}
          />
          <View style={{flex: 1}}>
            {loading ? (
               <ScrollView
                contentContainerStyle={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 10,
                  justifyContent: 'center',
                  paddingBottom: responsiveHeight(11),
                }}>
                {Array.from({length: 18}).map((_, index) => (
                  <ShimmerItem key={index} />
                ))}
              </ScrollView>
            ) : symptomsList.length === 0 && searchQuery !== '' ? (
              <View style={{alignItems: 'center', marginTop: 40}}>
                <CustomText
                  style={{
                    fontSize: responsiveFontSize(2),
                    color: Colors.Gray,
                  }}>
                {t('screens.health_interest.no_data_found')}

                </CustomText>
              </View>
            ) : (
              <ScrollView
                contentContainerStyle={{
                  paddingHorizontal: 0,
                  paddingVertical: 0,
                  gap: 10,
                  paddingBottom: responsiveHeight(11),
                }}
              
                scrollEventThrottle={16}
                style={{flex: 1}}
                bounces={false}
                onScroll={handleScroll}
                showsVerticalScrollIndicator={false}>
                <View className="flex-row  flex-wrap gap-3 justify-center">
                  {symptomsList?.map(item => {
                    const isSelected = selectedSymptoms.some(
                      s => Number(s.id) === item.hi_id,
                    );
                    let colors = isSelected
                      ? [ '#00BFFF','#007BFF']
                      : ['#fff', '#d1d5db'];
                    return (
                      <LinearGradient
                        key={item?.hi_id}
                        className=" mb-2 items-center justify-center"
                        colors={colors}
                        start={{x: 0.0, y: 0.25}} end={{x: 0.5, y: 1.0}}
                        style={[
                          {
                            borderColor: isSelected
                              ? Colors.White
                              : Colors.borderColor,
                            width: responsiveWidth(28),
                            // height: responsiveHeight(16),
                            elevation: 5,
                            paddingVertical:5,
                            marginBottom: 10,
                            borderRadius:20,
                            // borderWidth:1,
                            
                          },
                        ]}>
                        <TouchableOpacity
                          onPress={() => handleToggleSymptom(item)}
                          className="rounded-md w-full   items-center py-3 px-2 gap-4 justify-center">
                            
                            {
                              item?.image ? <Image
                            source={{uri:item?.image}}
                            style={{
                              width:responsiveHeight(8),
                              height:responsiveHeight(8),
                              resizeMode:"contain"
                            }}
                            />:<Image
                            source={ICON.noIcon}
                            style={{
                              width:responsiveHeight(5),
                              height:responsiveHeight(5),
                              resizeMode:"contain"
                            }}
                            />
                            }
                             
                          <CustomText
                            fontWeight='semibold'
                            style={{
                              // fontWeight:"600",
                              lineHeight: responsiveFontSize(2.2),
                              fontSize: responsiveFontSize(1.7),
                              color: isSelected ? Colors.White : Colors.Dark,
                              textAlign:'center'
                            }}>
                            {item?.hi_name}
                          </CustomText>
                        </TouchableOpacity>
                      </LinearGradient>
                    );
                  })}
                </View>
               
              </ScrollView>
            )}
          </View>
        </View>

        {/* Submit button always at the bottom */}
        <View style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          backgroundColor: theme.background,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingBottom: 10,
          paddingTop: 10,
          // iOS blur effect
          ...(Platform.OS === 'ios'
            ? {
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }
            : {}),
        }} className="items-center  py-2  absolute bottom-0 z-20 w-full  justify-center  self-center">
          {selectedSymptoms.length ? (
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{flex: 1}}
              className="rounded-lg"
              colors={['#199dd5', '#74bc62']}>
              <TouchableOpacity
                onPress={() => handleAdd('update')}
                className="rounded-lg"
                disabled={submitting}
                style={styles.btnOutline}>
                <Text
                  className="text-white"
                  style={{fontSize: responsiveFontSize(1.9)}}>
                  {submitting ? <ActivityIndicator size={"small"} color={Colors.White}/>:t('buttons.submit')}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          ) : (
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{flex: 1}}
              className="rounded-lg"
              colors={['#199dd5', '#74bc62']}>
              <TouchableOpacity
                onPress={() => handleAdd('add')}
                className="rounded-lg"
                    disabled={submitting}
                style={styles.btnOutline}>
                <Text
                  className="text-white"
                  style={{fontSize: responsiveFontSize(1.9)}}>
                        {submitting ? <ActivityIndicator size={"large"} color={Colors.White}/>:t('buttons.submit')}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          )}
          {/* {!selectedSymptoms.length && !loading && params?.name === 'login' && (
            <TouchableOpacity
              onPress={onSkip}
              className="rounded-lg mt-5 mb-4 z-10"
              style={[{borderColor: Colors.primary}]}> 
              <Text
                style={{
                  fontSize: responsiveFontSize(1.9),
                  color: Colors.primary,
                }}>
                Skip
              </Text>
            </TouchableOpacity>
          )} */}
        </View>
        <Toast config={toastConfig} position="top" />
      </View>
    </ImageBackground>
  );
};

export default memo(Symptoms);

const styles = StyleSheet.create({
  btnOutline: {
    width: responsiveWidth(93),
    paddingVertical: responsiveHeight(2),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    gap:10,
    marginLeft:20,
    alignItems: 'center',
  },
});
