import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {Colors, Routes} from 'configs';
import Fonts from 'configs/Fonts';
import {IMAGE} from 'images/Image';
import {useNavigation} from '@react-navigation/native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AppointmentType} from 'type/appointment';
import moment from 'moment';
import {
  CalendarDaysIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
} from 'react-native-heroicons/outline';
import {BriefcaseIcon, VideoCameraIcon} from 'react-native-heroicons/solid';
import {Divider, Avatar} from 'react-native-paper';
import {AVATAR} from 'images/Avatar';
interface DoctorAppointmentProfile {
  id: number;
  name: string;
  profile_pic: string;
  qb_id: null;
  description: string;
  experience: number;
  expertise: string;
  languages: null;
  address: string;
  registration_number: string;
  fees: string;
  qualifications: string;
  first_name: string;
  available: boolean;
}
const DoctorAppointmentDetailCard = ({data}: DoctorAppointmentProfile) => {
  const {navigate} = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <View style={[styles.profile]}>
          <View style={styles.availableStatus}>
            <View
              style={{
                width: 15,
                height: 15,
                borderRadius: 10,
                backgroundColor: data?.available
                  ? Colors.Malachite
                  : Colors.Red,
              }}></View>
          </View>
          {!data?.profile_pic && (
            <Avatar.Image source={AVATAR.dummy} size={responsiveWidth(18)} />
          )}
          {data?.profile_pic && (
            <Avatar.Image
              source={{uri: data.profile_pic}}
              size={responsiveWidth(18)}
            />
          )}
        </View>
        <View style={styles.details}>
          <Text style={styles.name}>Dr. {data?.name}</Text>
          <Text
            style={{
              color: Colors.primary,
              fontWeight: '400',
              fontSize: responsiveFontSize(1.6),
            }}>
            {data?.description}
          </Text>

          <View style={{marginRight: 2}}>
            {data?.address ? (
              <Text style={styles.textContent}>{data?.address}</Text>
            ) : null}
          </View>
          {data?.experience ? (
            <View style={styles.timeContainer}>
              <View
                style={{
                  backgroundColor: Colors.lightGreen,
                  padding: 5,
                  borderRadius: 50,
                }}>
                <BriefcaseIcon size={15} color={Colors.ForestGreen} />
              </View>

              <Text style={styles.experience}>{data?.experience} Years</Text>
            </View>
          ) : null}
        </View>
        
      </View>
    </View>
  );
};

export default DoctorAppointmentDetailCard;

const styles = StyleSheet.create({
  container: {backgroundColor: '#fff'},
  itemContainer: {
    // elevation: 3,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: 10,
    alignItems: 'center',
    alignSelf: 'center',
  },

  subtitle: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
  },
  textContent: {
    fontSize: responsiveFontSize(1.5),
    color: Colors.Gray,
  },

  profile: {
    justifyContent: 'center',
    borderWidth: 2,
    alignSelf: 'center',
    borderColor: Colors.borderColor,
    borderRadius: responsiveWidth(15),
  },
  videoCall: {
    backgroundColor: Colors.lightPrimary,
    padding: 5,
    borderRadius: 50,
    marginLeft: 'auto',
  },
  name: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
  },
  mobile: {
    fontSize: 16,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  details: {
    marginLeft: responsiveWidth(2.5),
    flex: 1,
    flexWrap: 'wrap',
  },
  time: {
    fontSize: 12,
    textAlign: 'center',
  },
  experience: {
    fontSize: responsiveFontSize(1.5),
    textAlign: 'center',
    color: Colors.ForestGreen,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  timeContainer: {
    flexDirection: 'row',
    padding: 2,
    alignItems: 'center',
  },
  availableStatus: {
    position: 'absolute',
    elevation: 2,
    zIndex: 99,
    right: 5,
    borderRadius: 10,
    bottom: 2,
  },
});
