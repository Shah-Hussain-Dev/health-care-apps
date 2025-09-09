import {Colors} from 'configs';
import Fonts from 'configs/Fonts';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {ICON} from 'images/Icon';
import React, {memo, useCallback, useLayoutEffect, useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Linking,
  PermissionsAndroid,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Searchbar} from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {getItem} from 'utils/localStorage/asynStorage';

import axios from 'axios';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import ListLoader from 'components/LoadingShimmer/ListLoader';
import ShimmerLoader from 'components/LoadingShimmer/ShimmerLoader';
import {CustomText} from 'components/Text/CustomText';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {
  AdjustmentsHorizontalIcon,
  MagnifyingGlassIcon,
} from 'react-native-heroicons/outline';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {useUserLocation} from 'redux/hooks/useUserLocation';
import NearestAtmList from './NearestAtmList';
import {useNearestCentersQuery} from '../../../hooks/useNearestCentersQuery';
import {HealthCenter} from '../../../services/nearestAtmService';
import {styles} from './styles';
import { useTranslation } from 'react-i18next';

const NearestAtm = () => {
  const [activeRadius, setActiveRadius] = useState('All');
  const [searchToggle, setSearchToggle] = useState(false);
  const [filter, setFilter] = useState('');
  const [searchResults, setSearchResults] = useState<HealthCenter[]>([]);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const {theme, isDarkMode} = useTheme();
  const userLocation = useUserLocation();
  const radiusAvailable = ['All', '2', '5', '7', '10'];
  const {t} = useTranslation()
  const {
    data: healthCenters = [],
    isLoading,
    refetch,
    isFetching,
  } = useNearestCentersQuery(activeRadius, userLocation);

  // useLayoutEffect(() => {
  //   let id = setTimeout(() => {
  //     if (userLocation) {
  //       refetch();
  //     }
  //   }, 1000);
  //   return () => clearTimeout(id);
  // }, [userLocation]);

  const openLocationSettings = () => {
    Linking.openSettings();
  };

  const filterCenters = (text: string) => {
    if (text === '') {
      setSearchResults([]);
    } else {
      setFilter(text);
      const filtered = healthCenters?.filter((item: HealthCenter) => {
        const lowerText = text.toLowerCase().trim();
        if (lowerText !== '') {
          return (
            item?.address?.toLowerCase().includes(lowerText) ||
            item?.block?.toLowerCase().includes(lowerText) ||
            item?.city_name?.name?.toLowerCase().includes(lowerText) ||
            item?.state_name?.name?.toLowerCase().includes(lowerText)
          );
        }
      });
      setSearchResults(filtered);
    }
  };

  const filterDataByRadius = (distance = 'All') => {
    setActiveRadius(distance);
    // refetch();
  };

  const renderItem = useCallback(
    ({item, index}: {item: HealthCenter; index: number}) => (
      <View className="mt-2">
        <NearestAtmList
          healthCenters={healthCenters}
          callingFrom="centers"
          item={item}
          index={index}
        />
      </View>
    ),
    [healthCenters],
  );

  const LoadingAtm = () => {
    return (
      <View className="mx-4  " style={{marginTop: responsiveHeight(8)}}>
        <ListLoader item={6} />
      </View>
    );
  };

  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        flex: 1,
        paddingTop: getStatusBarHeight() - 10,
        width: '100%',
        paddingBottom: responsiveHeight(9),
      }}
      blurRadius={100}>
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
      <View style={styles.header}>
        <ButtonIconHeader
          title={t('screens.nearest_centers.header_title')}
          tintColor={theme.headingText}
          borderColor={theme.headingText}
          titleColor={theme.headingText}
        />
        {!permissionDenied && (
          <TouchableOpacity
            className={`${theme.bgClass}  mt-4`}
            onPress={() => {
              setSearchToggle(!searchToggle);
              setActiveRadius('All');
            }}
            style={{
              width: responsiveWidth(10),
              height: responsiveWidth(10),
              padding: 3,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: responsiveWidth(5),
            }}>
            {!searchToggle ? (
              <MagnifyingGlassIcon
                size={responsiveFontSize(3)}
                color={theme.text}
              />
            ) : (
              <AdjustmentsHorizontalIcon
                size={responsiveFontSize(3)}
                color={theme.text}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      {isLoading || isFetching ? (
        <View className="mt-4">
          <View className="ml-4">
            <ShimmerLoader
              item={10}
              styles={{height: 30, borderRadius: 99, width: 60}}
            />
          </View>
          <View className="mt-3">
            <ListLoader item={6} />
          </View>
        </View>
      ) : (
        <>
          {!permissionDenied && searchToggle ? (
            <View>
              <Searchbar
                style={{
                  backgroundColor: theme.glassBackground,
                  fontSize: responsiveFontSize(2),
                  marginHorizontal: 20,
                  marginTop: 20,
                }}
                placeholder="Search by Block, Address, City, State.."
                inputStyle={{
                  color: theme.headingText,
                  fontSize: responsiveFontSize(1.8),
                  paddingVertical: 0,
                }}
                value={filter}
                placeholderTextColor={theme.subText}
                onChangeText={text => {
                  filterCenters(text);
                  setFilter(text);
                }}
                iconColor={theme.subText}
              />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                {!permissionDenied && searchResults.length > 0 && (
                  <>
                    <CustomText
                      style={{textAlign: 'center', color: Colors.primary}}>
                      Search Result ({searchResults.length}) Centers Found
                    </CustomText>
                  </>
                )}
              </View>
            </View>
          ) : healthCenters?.length > 0 ? (
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                marginTop: 10,
              }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {radiusAvailable?.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => filterDataByRadius(item)}
                    style={{
                      backgroundColor: activeRadius === item ? Colors.primary : theme.glassBackground
                    }}
                    className={`mx-2 px-5 mt-2  py-2   rounded-full  mb-4 `}
                    key={index}>
                    <CustomText
                      style={{
                        fontSize: responsiveFontSize(1.8),
                        lineHeight: responsiveFontSize(2.4),
                        color:
                          activeRadius === item ? Colors.White : theme.subText,
                      }}>
                      {item}
                      {item === 'All' ? null : 'Km'}
                    </CustomText>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          ) : null}

          {permissionDenied && (
            <View
              style={{
                width: responsiveWidth(95),
                alignSelf: 'center',
                padding: 10,
                // backgroundColor: 'red',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: responsiveHeight(10),
                borderRadius: 5,
                gap: 10,
              }}>
              <Image
                source={ICON.notfound}
                style={{
                  resizeMode: 'contain',
                  width: responsiveWidth(45),
                  height: responsiveWidth(50),
                }}
              />
              <CustomText style={{textAlign: 'center', color: Colors.Red}}>
                Please enable location permission in settings to use this
                feature.
              </CustomText>
              <TouchableOpacity
                onPress={openLocationSettings}
                style={{
                  marginTop: 10,
                  paddingHorizontal: responsiveWidth(10),
                  paddingVertical: responsiveHeight(1.5),
                  backgroundColor: Colors.primary,
                  borderRadius: 5,
                }}>
                <CustomText style={{textAlign: 'center', color: Colors.White}}>
                  Open Settings
                </CustomText>
              </TouchableOpacity>
            </View>
          )}

          {!permissionDenied ? (
            healthCenters.length > 0 ? (
              <FlatList
                data={filter ? searchResults : healthCenters}
                showsVerticalScrollIndicator={false}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                refreshing={isFetching}
                onRefresh={refetch}
              />
            ) : (
              <View
                style={{
                  marginTop: responsiveHeight(15),
                  marginBottom: responsiveHeight(5),
                }}>
                <View
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Image
                    source={ICON.notfound}
                    style={{height: 100, alignSelf: 'center', opacity: 0.9}}
                    resizeMode="contain"
                  />
                  <CustomText
                    style={{
                      color: 'red',
                      fontSize: responsiveFontSize(2.5),
                      marginTop: 10,
                    }}>
                    Center Not Found
                  </CustomText>
                </View>
              </View>
            )
          ) : null}
        </>
      )}
    </ImageBackground>
  );
};

export default memo(NearestAtm);
