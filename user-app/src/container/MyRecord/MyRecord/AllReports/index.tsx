import {
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  View,
  ImageBackground,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import React, {useEffect, useState, useCallback, useMemo} from 'react';
import {CustomText} from 'components/Text/CustomText';
import useCustomHeader from 'hooks/useCustomHeader';
import {Colors} from 'configs';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {useNavigation, useRoute} from '@react-navigation/native';
import NotFound from 'components/NotFound/NotFound';
import {
  getCurrentLocation,
  requestLocation,
} from 'utils/geoLoaction/localtionUtils';
import {getItem} from 'utils/localStorage/asynStorage';
import axios from 'axios';
import NearestAtmList from 'container/Setting/NearestAtm/NearestAtmList';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import MiniLoader from 'components/Loader/MiniLoader';
import {ScrollView} from 'react-native';
import scale from 'utils/scale';
import {StackNavigation} from 'navigation';
import Loader from 'components/Loader/Loader';
import {Text} from 'react-native';
import {Image} from 'react-native';
import {ICON} from 'images/Icon';
import HeaderGradient from 'components/HeaderGradient/HeaderGradient';
import {Searchbar} from 'react-native-paper';
import ShimmerLoader from 'components/LoadingShimmer/ShimmerLoader';
import {ThemeProp, useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {getStatusBarHeightForAll} from 'style/Theme';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import Header from 'components/Header/Header';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {useAllReportsQuery} from 'services/reportApi';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { NEAREST_CENTER_LIST_API } from 'configs/Const';
import { hexToRgba } from 'configs/Colors';

export interface ReportTypes {
  name: string;
  icon: string;
  result: Result[];
}

export interface Result {
  report_id: number;
  date: Date;
  report: null | string;
}
type ReportTypeList = {
  name: string;
  id: number;
};
const AllReports: React.FC = () => {
  // useCustomHeader('All Reports');
  const {theme, isDarkMode} = useTheme();
  const [searchQuery, setSearchQuery] = React.useState('');
  const styles = createStyles(theme);
  const {navigate} = useNavigation<StackNavigation>();
  const {params} = useRoute();
  const paramsData = params?.data;
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);
  const [loading, setLoading] = useState(false);
  const [healthCenters, setHealthCenters] = useState([]);
  const [reportTypeList, setReportTypeList] = useState<ReportTypeList[]>([]);
  const [selectedCategoryTag, setSelectedCategoryTag] = useState<string | null>(
    'all',
  ); // Change to a single tag
  const currentUserData = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );
  const {
    data: reports,
    isLoading,
    refetch,
  } = useAllReportsQuery(currentUserData?.profile_id);

  useEffect(() => {
    const fetchLocation = async () => {
      const granted = await requestLocation();
      if (granted) {
        getCurrentLocation(setLocationLoading, setLocation);
      }
    };

    fetchLocation();
  }, []);

  useEffect(() => {
    if (location) {
      getNearestCentersList();
    }
  }, [location]);

  useEffect(() => {
    if (reports && reports.length > 0) {
      const reportType = reports.map((item: any) => item.name);
      setReportTypeList(['All', ...reportType]);
    }
  }, [reports]);
  const getNearestCentersList = useCallback(async () => {
    const apiUrl = NEAREST_CENTER_LIST_API;

    try {
      const userToken = await getItem('token');
      const formData = new FormData();
      formData.append('lat', location?.latitude);
      formData.append('long', location?.longitude);
      formData.append('radius', 5);

      const response = await axios.post(apiUrl, formData, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
          Authorization: `${userToken}`,
        },
      });

      const result = response.data;
      if (result?.data) {
        setHealthCenters(result.data.slice(0, 3));
      }
    } catch (error) {
      console.log('Error during fetching nearest centers list', error);
    }
  }, [location]);

  // useEffect(() => {
  //   getAllReports();
  // }, []);

  // const getAllReports = async () => {
  //   // setLoading(true);
  //   try {
  //     const payload = {
  //       patient_id: paramsData?.profile_id,
  //     };
  //     const response = await apiCallWithHeader(
  //       'patients/reports',
  //       'POST',
  //       payload,
  //     );
  //     if (response?.status?.result) {
  //       const result = response.data;
  //       const reportType = result?.map((item: any) => item.name);
  //       setReports(result);
  //       setReportTypeList(['All', ...reportType]);
  //     } else {
  //       setReports([]);
  //     }
  //   } catch (error) {
  //     console.log('Error Fetching Reports', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const normalizeData = (data: any) => {
    if (data.result && !Array.isArray(data.result)) {
      // Convert object to array
      data.result = Object.keys(data.result).map(key => data.result[key]);
    }
    return data;
  };

  const handleCategoryTagPress = (tag: string) => {
    setSelectedCategoryTag(tag.toLowerCase()); // Set the selected tag
  };

  const filteredReports = useMemo(() => {
    if (!searchQuery && selectedCategoryTag === 'all') return reports;
    return reports.filter(report => {
      if (!report || !report.name) return false;
      const reportName = report.name.toLowerCase().trim();
      const query = searchQuery.toLowerCase().trim();
      if (query && reportName.indexOf(query) === -1) return false;
      if (selectedCategoryTag && selectedCategoryTag !== 'all') {
        return report.name?.toLowerCase().trim().includes(selectedCategoryTag);
      }
      return true;
    });
  }, [reports, searchQuery, selectedCategoryTag]);
  const renderCategoryTags = useCallback(
    ({item}) => {
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={{backgroundColor:   selectedCategoryTag === item?.toLowerCase()
              ? hexToRgba(Colors.Malachite,0.9):theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}}
          className={`mx-2 px-4  py-2 rounded-full` }
          onPress={() => handleCategoryTagPress(item)}>
          <CustomText
            variant="normal"
            className={` ${
              selectedCategoryTag === item?.toLowerCase()
                ? 'text-white'
                : 'text-white'
            }`}
            style={{
              fontSize: responsiveFontSize(1.5),
              lineHeight: responsiveFontSize(2),
            }}>
            {item}
          </CustomText>
        </TouchableOpacity>
      );
    },
    [selectedCategoryTag],
  );
  const showReport = (data: ReportTypes) => {
    const normalizedData = normalizeData(data);
    navigate('ParameterWiseReport', {data: normalizedData});
  };
  const renderItem = useCallback(({item}) => {
    return (
      <TouchableOpacity
        onPress={() => showReport(item)}
        activeOpacity={0.8}
        style={styles.card}
        
        key={item.id}>
        <View style={styles.iconContainer}>
          <Image
            source={item.icon ? {uri: item.icon} : ICON.noImage}
            style={styles.reportIcon}
          />
        </View>
        <View style={styles.cardContent}>
          <CustomText style={[styles.contentLabel, {color: theme.headingText}]}>
            {item.name}
          </CustomText>
        </View>
      </TouchableOpacity>
    );
  }, []);

  const keyExtractor = useCallback(
    item => `${item.name}_${item.report_id}`,
    [],
  );

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  return (
    <ImageBackground
      blurRadius={10}
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{paddingBottom: responsiveHeight(2), flex: 1}}>
      <ScrollView
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        style={styles.container}>
        <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
        <Header
          style={{marginLeft: 15, paddingTop: responsiveHeight(7)}}
          title="All Reports"
          tintColor={theme.headingText}
          borderColor={theme.headingText}
          titleColor={theme.headingText}
        />
        {filteredReports && filteredReports?.length > 0 ? (
          <>
            <View className="py-3 mt-3 px-3 flex-row ">
              <Searchbar
                placeholder="Search Report..."
                elevation={1}
                iconColor={theme.subText}
                placeholderTextColor={theme.subText}
                style={{
                  backgroundColor: theme.glassBackground,
                  color: theme.subText,
                  width: '100%',
                  height: '100%',
                  // borderWidth:1,
                  borderColor:theme.borderTransparent
                }}
                onChangeText={setSearchQuery}
                value={searchQuery}
              />
            </View>

            <View className="mb-3 mt-2 ">
              <View>
                {reportTypeList?.length > 0 && filteredReports.length > 0 ? (
                  <>
                    {isLoading ? (
                      <View className=" mx-2">
                        <ShimmerLoader
                          item={5}
                          styles={{height: 30, borderRadius: 99, width: 70}}
                        />
                      </View>
                    ) : (
                      <FlatList
                        data={reportTypeList}
                        renderItem={renderCategoryTags}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        className="mx-2"
                        initialNumToRender={10}
                        maxToRenderPerBatch={10}
                      />
                    )}
                  </>
                ) : null}
              </View>
            </View>
          </>
        ) : searchQuery ? (
          <>
            <View className="py-3 mt-3 px-3 flex-row ">
              <Searchbar
                placeholder="Search Report..."
                elevation={1}
                style={{
                  backgroundColor: theme.glassBackground,
                  width: '100%',
                  height: '100%',
                }}
                onChangeText={setSearchQuery}
                value={searchQuery}
              />
            </View>
            <View style={{alignItems: 'center', marginTop: 0}}>
              <NotFound
                  title={`No Records Found.`}
                  subTitle={'Please Search the correct report.'}
                  btnEnable={false}
                />
            </View>  
          </>
        ) : null}

        <FlatList
          data={filteredReports}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          style={{width: '100%'}}
          columnWrapperStyle={[styles.columnWrapper]}
          contentContainerStyle={styles.contentContainer}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={() => refetch()}
            />
          }
          ListEmptyComponent={() =>
            !searchQuery && (!reports || reports.length === 0) ? (
              <View style={{marginTop: responsiveHeight(-15)}}>
                <NotFound
                  title={`No Records Found.`}
                  subTitle={'Please visit to our nearest center.'}
                  btnEnable={false}
                />
                {!isLoading && healthCenters?.length > 0 ? (
                  <View style={{marginTop: responsiveHeight(-14)}}>
                    <CustomText
                      style={{textAlign: 'center', color: theme.headingText}}
                      variant="heading"
                      fontWeight="semibold">
                      Centers Near By You
                    </CustomText>
                    <View style={styles.nearestCentersContainer}>
                      {healthCenters.map((item, index) => (
                        <View key={index}>
                          <NearestAtmList
                            healthCenters={healthCenters}
                            location={location}
                            callingFrom="centers"
                            item={item}
                            index={index}
                          />
                        </View>
                      ))}
                      <ButtonLinear
                        white
                         colors={[Colors.primary,Colors.BlueCrayola]}
                        title={'View all centers'}
                        onPress={() => navigate('NearestAtm')}
                        style={styles.viewAllButton}
                      />
                    </View>
                  </View>
                ) : (
                  <MiniLoader />
                )}
              </View>
            ) : null
          }
        />
        <Loader loading={isLoading} />
      </ScrollView>
    </ImageBackground>
  );
};

export default AllReports;

const createStyles = (theme:ThemeProp) =>
StyleSheet.create({
  container: {},
  flatListContainer: {
    width: '100%',
    flex: 1,
  },
  card: {
    width: '45%',
    borderRadius: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 15,
    marginTop: 10,
    rowGap: 10,
    backgroundColor: theme.glassBackground,
    borderWidth: 1,
    borderColor: theme.borderTransparent,
  },
  reportIcon: {
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    resizeMode: 'contain',
  },
  columnWrapper: {
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  contentContainer: {
    gap: 10,
  },
  iconContainer: {
    borderRadius: 100,
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  contentLabel: {
    fontSize: responsiveFontSize(1.4),
  },
  subHeading: {
    fontSize: 10,
    color: Colors.Gray,
  },
  nearestCentersContainer: {
    marginTop: 20,
  },
  viewAllButton: {
    marginBottom: scale(50),
    borderRadius: 4,
    marginHorizontal: 15,
  },
});
