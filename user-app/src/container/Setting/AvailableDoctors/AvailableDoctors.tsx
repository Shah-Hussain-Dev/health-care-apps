import { FlatList, Image, ScrollView, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ICON } from 'images/Icon';
import Loader from 'components/Loader/Loader';
import { Colors } from 'configs';
import Fonts from 'configs/Fonts';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getItem } from 'utils/localStorage/asynStorage';
import { AVATAR } from 'images/Avatar';
import { Divider } from 'react-native-paper';

const AvailableDoctors = () => {
  const [loading, setLoading] = useState(false);
  const [doctorList,setDoctorList]= useState([]);
  const [userToken, setUserToken] = useState(null);
  const {params} = useRoute();
  const {goBack} = useNavigation()

  useEffect(() => {
    const getToken = async () => {
      const token = await getItem('token');
      setUserToken(token);
    };
    getToken();
    
  }, []);
  
  useEffect(() => {
    if (userToken) {
      fetchData();
    }
  }, [userToken]);
  const apiUrl =`https://apilscl.healthatm.in/Mover/getOnlineDoctorsNew/?consultation_type=1&kioskid=${params.kioskId}`;
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Token ${userToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      if(result?.body?.doctorlist.length > 0){
        setDoctorList(result?.body?.doctorlist)
        setLoading(false)
      }else{
        ToastAndroid.show("Doctor not Available", ToastAndroid.BOTTOM);
        goBack();
      }

    } catch (error) {
      console.error('Error:', error);
      setLoading(false)
    }
  };
type ReportType = {
  name: string;
  id: number;
  type: string;
  icon: string;
  subHeading: string;
};

const reportData: ReportType[] = [
  {
    name: 'Kiosk Reports',
    id: 1,
    icon: ICON.kioskReportIcon,
    subHeading:"See all your reports generated on our Health Kiosk.",
    type: 'kioskreport',
  },
  {
    name: 'Prescription Reports',
    id: 2,
    icon: ICON.presReportIcon,
    subHeading:"Check your all prescriptions generated from teleconsultations.",
    type: 'prescriptionreport',
  },
  {
    name: 'Online Reports',
    id: 4,
    icon: ICON.onlineReportIcon,
    subHeading:"Click to view your Nutrition or Diet Plan anytime.",
    type: 'onlinereport',
  },
  {
    name: 'Dermascope / Otoscope',
    id: 5,
    icon: ICON.dermaReportIcon,
    subHeading:"You can view your Dermascope, Otoscope and  Uploaded reports here.",
    type: 'scannedreports',
  },
  {
    name: 'Audio Reports',
    id: 6,
    icon: ICON.audioReportIcon,
    type: 'audioreport',
    subHeading:"Play your Stethoscope  reports here on a single click.",
  },
];



const renderItem = ({item}) => (
  <TouchableOpacity style={styles.card} onPress={() => null}>
    <View style={styles.iconContainer}>
    {item?.profilepic ? <Image source={{uri:item?.profilepic}} style={styles.reportIcon} resizeMode='contain' />: <Image source={AVATAR.dummy} style={styles.reportIcon} resizeMode='contain' /> }
    </View>
    <View style={styles.cardContent}>
      <Text style={styles.contentLabel}>{item?.movername.toUpperCase()}</Text>
     {item?.qualification ?  <Text style={styles.desgination}>{item?.qualification}</Text> : null}
     {item?.city  ? <>
     <View style={{width:'100%',borderTopWidth:1, marginVertical:4,borderColor:Colors.borderColor}}></View>
      <Text style={styles.subHeading}>{item?.city}</Text>
     </>: null}
      {/* <Text style={styles.time}>Timing: {item?.working_hours.split('-')[0]+ "AM " +" "+ item?.working_hours.split('-')[0]+"PM" }</Text> */}
    </View>
  </TouchableOpacity>
);
  return (
    <View style={styles.container}>
    <View style={styles.cardContainer}>
      <FlatList
        data={doctorList}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(_,index) => index.toString()}
      />
    </View>
    <Loader loading={loading} />
  </View>
  )
}

export default AvailableDoctors

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    width: '100%',
  },
  cardContainer: {

    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderLeftColor:Colors.primary,
    borderLeftWidth:6,
    width: '90%',
    borderRadius: 4,
    elevation: 4,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignSelf:'center',
    padding: 15,
    marginBottom: 20,
  },
  subHeading: {
    fontSize: 12,
    color: Colors.Gray,
    textTransform:'capitalize',
  },
  desgination: {
    fontSize: 12,
    color: Colors.Gray,
    textTransform:'uppercase',
  },
  time: {
    fontSize: 12,
    fontWeight:'bold',
    color: Colors.BlueCrayola,
  },
  iconContainer: {
    // backgroundColor: Colors.primary,
    borderRadius: 100,
    height: 60,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportIcon: {
    height: 60,
    width:'100%',
    borderRadius:100,
    // backgroundColor:Colors.primary
  },
  cardContent: {
    marginLeft: 20,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flex: 1,
  },
  contentLabel: {
    fontSize: 14,
    color: Colors.Dark,
    fontWeight: 'bold',
    fontFamily: Fonts.Regular,
  },
  subLabel: {
    color: Colors.Gray,
  },
});
