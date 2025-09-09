import React, {useEffect, useState} from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import useCustomHeader from 'hooks/useCustomHeader';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import {ChevronLeftIcon} from 'react-native-heroicons/solid';
import {StackNavigation} from 'navigation';
import {CustomText} from 'components/Text/CustomText';
import Colors from 'configs/Colors';
import {IMAGE} from 'images/Image';
import {Image} from 'react-native';
import {
  BarChart,
  LineChart,
  PieChart,
  PopulationPyramid,
} from 'react-native-gifted-charts';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {PARAMETER_RECOMMENDATIONS} from 'configs/Const';
import BMIChart from 'components/ReportsCharts/BMIChart';
import {getUserToken} from 'utils/localStorage/asynStorage';
import axios from 'axios';

type RecTypes = {
  label: string;
  title: string;
  description: string;
  image: string;
};
const ReportResult = () => {
  const {params} = useRoute<RouteProp<ParamListBase>>();
  useCustomHeader('Recommendations');
  const [recommendations, setRecommendations] = useState<RecTypes>();

  // Find the BMI object
  // const healthDataRange = data.find(
  //   obj =>
  //     obj.name?.toLocaleLowerCase() === params.data.name.toLocaleLowerCase(),
  // );

  // const test = data.find(
  //   obj =>
  //     obj.name?.toLocaleLowerCase() === params.data.name.toLocaleLowerCase(),
  // );

  const {navigate, goBack} = useNavigation<StackNavigation>();
  const [state, setState] = useState('idle');

  // Generate pie data dynamically based on received data

  useEffect(() => {
    getRecommendations();
  }, []);

  const getRecommendations = async () => {
    try {
      const payload = {
        parameter_id: params?.data?.id,
      };
      const token = await getUserToken();
      const res = await axios.post(PARAMETER_RECOMMENDATIONS, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = res.data.status;
      if (!result.status) {
        return;
      }

      if (result.status) {
        let filterData = result.recommendation.filter(
          item =>
            item.label.toLowerCase() === params.data.inference.toLowerCase(),
        );
        setRecommendations(filterData[0]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <CustomText
        variant="para"
        fontWeight="bold"
        style={{
          color: Colors.Dark,
          marginTop: 10,
          marginBottom: 10,
          textTransform: 'capitalize',
          textAlign: 'left',
          marginLeft: 15,
        }}>
        {recommendations?.title}
      </CustomText>
      <View
        style={{
          width: responsiveWidth(95),
          marginBottom: responsiveHeight(2),
          borderWidth: 1,
          borderColor: Colors.borderColor,
          alignSelf: 'center',
          backgroundColor: Colors.White,
          padding: 10,
          borderRadius: 10,
        }}>
        <Image
          source={{
            uri: recommendations?.image,
          }}
          style={{
            width: '100%',
            height: responsiveHeight(25),
            borderRadius: 10,
            resizeMode: 'contain',
          }}
        />
        <View className="px-1 py-3">
          <CustomText
            variant="small"
            fontWeight="regular"
            style={{
              fontSize: responsiveFontSize(1.2),
              color: Colors.Gray,
              marginTop: 5,
              textTransform: 'capitalize',
              textAlign: 'justify',
            }}>
            {recommendations?.description}
          </CustomText>
        </View>
      </View>
    </ScrollView>
  );
};

export default ReportResult;
