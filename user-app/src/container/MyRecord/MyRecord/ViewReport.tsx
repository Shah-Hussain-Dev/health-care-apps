import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Feather from "react-native-vector-icons/Feather"
import Pdf from 'react-native-pdf';
import {ParamListBase, RouteProp, useRoute} from '@react-navigation/native';
import {Colors} from 'configs';
import ReactNativeBlobUtil from 'rn-fetch-blob';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import useCustomHeader from 'hooks/useCustomHeader';
import PDFViewer from 'components/PdfViewer/PdfViewer';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import Toast from 'react-native-toast-message';
import Header from 'components/Header/Header';
import {useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import moment from 'moment';
function ViewReport(): React.JSX.Element {
  const {params} = useRoute<RouteProp<ParamListBase>>();
  const currentUserData = useSelector(
    (state: RootState) => state.currentUser.currentUser,
  );

  const {theme, isDarkMode} = useTheme();

  function getFileExtension(url: string) {
    const path = url.includes('?') ? url.split('?')[0] : url; // Remove query parameters if they exist
    const segments = path.split('/');
    const lastSegment = segments[segments.length - 1];
    const fileName = decodeURIComponent(lastSegment);
    const dotIndex = fileName.lastIndexOf('.');
    if (dotIndex !== -1) {
      return fileName.slice(dotIndex + 1);
    }
    return null;
  }
  const toastConfig = getToastConfig();

  const checkPermissionAndDownloadReport = async (fileUrl: string) => {
    let version = Number(Platform.Version);
    if (Platform.OS === 'ios') {
      downloadFile(fileUrl);
    } else {
      const permission = PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;

      if (version < 30) {
        // For devices below Android 11
        const hasPermission = await PermissionsAndroid.check(permission);

        if (hasPermission) {
          downloadFile(fileUrl);
          showNotification('success', 'Success', 'File Download Successfully');
        } else {
          const status = await PermissionsAndroid.request(permission, {
            title: 'Storage Permission Required',
            message:
              'Application needs access to your storage to download File',
          });

          if (status === PermissionsAndroid.RESULTS.GRANTED) {
            downloadFile(fileUrl);
            showNotification(
              'success',
              'Success',
              'File Download Successfully',
            );
          } else {
            Alert.alert('Error', 'Storage Permission Not Granted');
          }
        }
      } else {
        // For Android 11 and above, handle scoped storage
        try {
          const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          ]);

          if (
            granted['android.permission.READ_EXTERNAL_STORAGE'] ===
              PermissionsAndroid.RESULTS.GRANTED &&
            granted['android.permission.WRITE_EXTERNAL_STORAGE'] ===
              PermissionsAndroid.RESULTS.GRANTED
          ) {
            // Start downloading
            downloadFile(fileUrl);
            showNotification(
              'success',
              'Success',
              'File Download Successfully',
            );
          } else {
            downloadFile(fileUrl);
            showNotification(
              'success',
              'Success',
              'File Download Successfully',
            );
          }
        } catch (err) {
          console.warn(err);
          Alert.alert('Error', 'Failed to request permission');
        }
      }
    }
  };

  const downloadFile = (fileUrl: string) => {
    // Use username-report-timestamp for unique filename
    const username = currentUserData?.name.trim() || 'user';
    const reportName = params?.name || 'report';
    const timestamp = moment().format('YYYY-MM-DD-HH-mm');
    const fileName = `${username}-${reportName}-${timestamp}.pdf`;
    let downloadPath =
      Platform.OS === 'ios'
        ? ReactNativeBlobUtil.fs.dirs.DocumentDir + '/' + fileName
        : ReactNativeBlobUtil.fs.dirs.DownloadDir + '/' + fileName;
    const android = ReactNativeBlobUtil.android;
    // Get today's date to add the time suffix in filename
    let date = new Date();
    // File URL which we want to download
    let FILE_URL = fileUrl;
    // Function to get extention of the file url
    let file_ext = getExtention(FILE_URL);
    file_ext = '.' + file_ext[0];
    const {config, fs} = ReactNativeBlobUtil;
    let RootDir = fs.dirs.PictureDir;
    let options = {
      fileCache: true,
      appendExt: 'pdf',
      addAndroidDownloads: {
        title: fileName,
        description: fileName,
        mime: 'application/pdf',
        useDownloadManager: true,
        mediaScannable: true,
        notification: true,
        path: downloadPath,
      },
    };
    config(options)
      .fetch('GET', FILE_URL)
      .then(async res => {
        const path = res.path();
        // Add a short delay to ensure file is written
        setTimeout(() => {
          try {
            android.actionViewIntent(path, 'application/pdf');
          } catch (err) {
            showNotification('error', 'Error', 'Could not open PDF. Please open it from your downloads folder.');
          }
        }, 1000); // 1 second delay
      })
      .catch(err => {
        showNotification('error', 'Error', 'Download failed. Please try again.');
      });
  };

  const getExtention = fileUrl => {
    // To get the file extension
    return /[.]/.exec(fileUrl) ? /[^.]+$/.exec(fileUrl) : undefined;
  };

  const fileExtension = getFileExtension(params.pdf);
  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        flex: 1,
        paddingTop: responsiveHeight(6),
      }}
      blurRadius={10}
      className="px-4">
      <View style={styles.header}>
        <Header
          title={params?.name}
          tintColor={theme.headingText}
          borderColor={theme.headingText}
          titleColor={theme.headingText}
        />
        {/* <ButtonIconHeader title={`${params?.name}`} tintColor={theme.text} /> */}
        <TouchableOpacity
          onPress={() => checkPermissionAndDownloadReport(params?.pdf)}
          className=" ">
          <Feather
            name="download"
            color={Colors.Malachite}
            size={responsiveFontSize(3)}
          />
        </TouchableOpacity>
      </View>
      <View style={{flex: 1, backgroundColor: 'transparent'}}>
        <View
          style={{flex: 1, justifyContent: 'flex-start', alignItems: 'center'}}>
          {fileExtension === 'pdf' ? (
            <Pdf
              trustAllCerts={false}
              source={{
                uri: params?.pdf,
              }}
              renderActivityIndicator={() => (
                <ActivityIndicator color={Colors.primary} size="large" />
              )}
              // enablePaging={true}
              scale={1.0}
              minScale={0.5}
              maxScale={3.0}
              // horizontal
              style={{
                marginVertical: 10,
                flex: 1,
                width: Dimensions.get('window').width - 20,
                backgroundColor: 'transparent',
              }}
            />
          ) : (
            <Image
              source={{uri: params?.pdf}}
              resizeMode="contain"
              style={{flex: 1, width: Dimensions.get('window').width - 30}}
            />
          )}
        </View>
        <Toast
          autoHide={true}
          visibilityTime={2500}
          bottomOffset={30}
          position="bottom"
          config={toastConfig}
        />
      </View>
    </ImageBackground>
  );
}

export default ViewReport;

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
});
