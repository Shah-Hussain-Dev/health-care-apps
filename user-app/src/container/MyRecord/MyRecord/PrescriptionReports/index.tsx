import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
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
import { Image } from 'react-native';
import { ICON } from 'images/Icon';
import { NEAREST_CENTER_LIST_API } from 'configs/Const';
import FastImage from 'react-native-fast-image';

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

const PrescriptionReports: React.FC = () => {
  useCustomHeader('Prescription Reports');

  const [reports, setReports] = useState<ReportTypes[]>([]);
  const {navigate} = useNavigation<StackNavigation>();
  const {params} = useRoute();
  const paramsData = params?.data;
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [healthCenters, setHealthCenters] = useState([]);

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
      // console.log('Error during fetching nearest centers list', error);
    }
  }, [location]);

  useEffect(() => {
    // getAllReports();
  }, []);

  const getAllReports = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        patient_id: paramsData?.profile_id,
      };
      const response = await apiCallWithHeader(
        'patients/reports',
        'POST',
        payload,
      );
      if (response?.status) {
        const result = response.data;
        setReports(result);
      } else {
        setReports([]);
      }
    } catch (error) {
      // console.log('Error Fetching Reports', error);
    } finally {
      setLoading(false);
    }
  }, [paramsData]);

  const normalizeData = (data: any) => {
    if (data.result && !Array.isArray(data.result)) {
      // Convert object to array
      data.result = Object.keys(data.result).map(key => data.result[key]);
    }
    return data;
  };
  
  const showReport = (data: ReportTypes) => {
    const normalizedData = normalizeData(data);
    navigate('ParameterWiseReport', { data: normalizedData });
  };
  const renderItem = useCallback(({item}) => {
    return (
      <TouchableOpacity
        onPress={() => showReport(item)}
        activeOpacity={0.8}
        style={styles.card}
        key={item.id}>
        <View style={styles.iconContainer}>
          
          <FastImage  resizeMode={FastImage.resizeMode.contain} source={item.icon ? {uri:item.icon} : ICON.noImage} style={styles.reportIcon} />
        </View>
        <View style={styles.cardContent}>
          <CustomText style={styles.contentLabel}>{item.name}</CustomText>
        </View>
      </TouchableOpacity>
    );
  }, []);

  const keyExtractor = useCallback(
    item => `${item.name}_${item.report_id}`,
    [],
  );


  return (
    <View style={styles.container}>
      <View style={styles.flatListContainer}>
        <FlatList
          data={reports}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.contentContainer}
          ListEmptyComponent={() => (
            <ScrollView >
              <NotFound
                title={`No Prescription Report Found.`}
                // subTitle={'Please visit to our nearest center.'}
                btnEnable={false}
              />
             
            </ScrollView>
          )}
        />
      </View>
      <Loader loading={loading} />
    </View>
  );
};

export default PrescriptionReports;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flatListContainer: {
    width: '100%',
    paddingTop: 4,
  },
  card: {
    backgroundColor: Colors.White,
    width: '45%',
    borderRadius: 10,
    elevation: 4,
    // height: responsiveHeight(15),
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignSelf: 'center',
    padding: 15,
    marginBottom: 20,
    rowGap: 10,
  },
  reportIcon:{
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    resizeMode:"contain"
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
    // backgroundColor: Colors.lightPrimary,
  },
  cardContent: {
    // marginLeft: 20,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  contentLabel: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: 'bold',
  },
  subHeading: {
    fontSize: 10,
    color: Colors.Gray,
  },
  nearestCentersContainer: {
    marginTop: 20,
    // paddingHorizontal:20
  },
  viewAllButton: {
    marginBottom: scale(50),
    borderRadius: 4,
    marginHorizontal: 15,
  },
});
