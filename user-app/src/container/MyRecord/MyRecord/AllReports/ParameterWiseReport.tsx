import {useNavigation, useRoute} from '@react-navigation/native';
import Header from 'components/Header/Header';
import Loader from 'components/Loader/Loader';
import NotFound from 'components/NotFound/NotFound';

import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import { hexToRgba } from 'configs/Colors';
import {ThemeProp, useTheme} from 'configs/theme/ThemeProvider';
import useCustomHeader from 'hooks/useCustomHeader';
import {ICON} from 'images/Icon';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import moment from 'moment';
import {StackNavigation} from 'navigation';
import React, {memo, useCallback, useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import ReactNativeBlobUtil from 'rn-fetch-blob';
import { getItem, getUserToken } from 'utils/localStorage/asynStorage';
import scale from 'utils/scale';
import {formatFullDateAndTime} from 'utils/time/formatDate';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import {checkPermissionAndDownloadReport} from "utils/helpers/fileDownloadHelper";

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

const ParameterWiseReport: React.FC = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {params} = useRoute();
  const {theme, isDarkMode} = useTheme();
  const styles = createStyles(theme);
  const [loading, setLoading] = useState(false);
  const paramsData = params?.data;
  const currentUserData = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );
  const toastConfig = getToastConfig();
  useEffect(() => {
    setLoading(true);
    let timerLoader = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timerLoader);
  }, []);
  useCustomHeader(paramsData.name);
  const getFileExtention = fileUrl => {
    // To get the file extension
    return /[.]/.exec(fileUrl) ? /[^.]+$/.exec(fileUrl) : undefined;
  };


  const navigateDietScreen = async(): void => {
    let clientId = 'yolo';
    let profile_id = currentUserData?.profile_id;
    let token = await getItem('token');
    // let source = `https://yolohealthpwa.netlify.app/`;
    if(profile_id && token){
    let source = `http://192.168.29.205:5173/insights?token=${token}&profile_id=${profile_id}`;
    navigate('WebViewWrapper', {source: source, name: 'Health Trends',showNavHeader:true });
    }
  };

  const renderItem = useCallback(({item}: {item: Result}) => {
    if (loading) {
      return null;
    } else {
      return (
        <Pressable
          style={styles.card}
          key={item.id}
          
          >
          <View style={styles.iconContainer}>
            <Image
              source={paramsData.icon ? {uri: paramsData.icon} : ICON.noImage}
              style={styles.reportIcon}
            />
          </View>
          <View style={styles.cardContent}>
            <CustomText
              variant="heading"
              style={[styles.contentLabel, {color: theme.headingText}]}>
              {paramsData?.name}
            </CustomText>
            <CustomText variant="small" style={{color: theme.subText}}>
              {formatFullDateAndTime(item?.date)}
            </CustomText>
            {item?.report ? (
              <View className="flex-row gap-x-2 mt-2">
                <TouchableOpacity
                  onPress={() => {
                    if (item.report) {
                      navigate('ViewReport', {
                        pdf: item.report,
                        title: formatFullDateAndTime(item?.date),
                        name: paramsData?.name,
                      });
                    }
                  }}
                  className=" rounded-md py-1 px-2"
                  style={styles.viewButton}>
                  <CustomText
                    style={styles.viewBtnText}>
                    View
                  </CustomText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    if (item?.report) {
                          const username = currentUserData?.name?.trim() || "user";
                          const reportName = paramsData?.name || "report";
                          checkPermissionAndDownloadReport(item?.report, username, reportName);
                       }
                  }}
                  className="rounded-md py-1 px-2"
                  style={styles.downloadButton}>
                  <CustomText  style={styles.downLoadBtnText}>
                    Download 
                  </CustomText>
                </TouchableOpacity>
                 {/* <TouchableOpacity
                  onPress={navigateDietScreen}
                  className="rounded-md py-1 px-2"
                  style={styles.downloadButton}>
                  <CustomText  style={styles.downLoadBtnText}>
                    Insights 
                  </CustomText>
                </TouchableOpacity> */}
              </View>
            ) : null}
          </View>
        </Pressable>
      );
    }
  }, []);

  const keyExtractor = useCallback(
    item => `${item.name}_${item.report_id}`,
    [],
  );

  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        flex: 1,
        paddingTop: responsiveHeight(7),
      }}
      blurRadius={10}
      className="px-4">
      <Header
        title={params?.data?.name}
        tintColor={theme.headingText}
        borderColor={theme.headingText}
        titleColor={theme.headingText}
      />
      <View style={styles.container}>
        <View style={styles.flatListContainer}>
          <FlatList
            data={paramsData?.result}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <NotFound title={`No Records Found`} btnEnable={false} />
            )}
          />
        </View>
        <Loader loading={loading} />
        <Toast
          autoHide={true}
          // visibilityTime={2500}
          position="bottom"
          config={toastConfig}
        />
      </View>
    </ImageBackground>
  );
};

export default memo(ParameterWiseReport);

const createStyles = (theme:ThemeProp)=> 
StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  flatListContainer: {
    width: '100%',
  },
  viewButton: {
    borderWidth: 1,
    justifyContent: 'center',
    backgroundColor: hexToRgba(Colors.Malachite,0.1),
    borderColor: Colors.Malachite,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
  },
    downloadButton: {
    borderWidth: 1,
    justifyContent: 'center',
    backgroundColor: hexToRgba(Colors.primary,0.1),
    borderColor: Colors.primary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
  },
  viewBtnText: {
    fontSize: responsiveFontSize(1.3),
    lineHeight: responsiveFontSize(2.5),
    color: Colors.Malachite,
    fontWeight: '600',
  },
  downLoadBtnText: {
    fontSize: responsiveFontSize(1.3),
    lineHeight: responsiveFontSize(2.5),
    color: Colors.primary,
    fontWeight: '600',
  },
  reportIcon: {
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    resizeMode: 'contain',
  },
  card: {
    width: '100%',
    borderRadius: 10,
    columnGap: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    padding: 15,
    backgroundColor: theme.glassBackground,
    borderWidth: 1,
    borderColor: theme.borderTransparent,
    marginVertical: 10,

  },
  columnWrapper: {
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  contentContainer: {
    marginTop: 20,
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
    fontSize: responsiveFontSize(2),
  },
  subHeading: {
    fontSize: 10,
    color: Colors.Gray,
  },
  nearestCentersContainer: {
    marginTop: 4,
  },
  viewAllButton: {
    marginBottom: scale(10),
    borderRadius: 4,
  },
});
