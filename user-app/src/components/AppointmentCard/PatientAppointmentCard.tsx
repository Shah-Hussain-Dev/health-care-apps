import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {AVATAR} from 'images/Avatar';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
} from 'react-native-heroicons/outline';
import {Avatar, Divider, List} from 'react-native-paper';
import {ICON} from 'images/Icon';
import {ScrollView} from 'react-native-gesture-handler';
import {IMAGE} from 'images/Image';
import {EnvelopeIcon, PhoneIcon} from 'react-native-heroicons/solid';

// "date": "2023-09-04",
// "start_time": "01:00:00",
// "end_time": "01:15:00",
// "status": "missed",
// "title": "I think my child has been exposed tochickenpox, what should I do? How long does it take to show signs of chickenpoxafter being exposed?",
// "appointment_id": "8PBIDYOX",
// "id": 125,
// "start_quarter": 4,
// "duration_quarters": 1,
// "patient_name": "Shah",
// "str_date": "2023-09-04",
// "patient": {
//     "id": 93,
//     "name": "Shah",
//     "photo_url": "https://s3.ap-south-1.amazonaws.com/yolo.django.stg/media/2.png",
//     "age": 24,
//     "gender": "Male",
//     "email": "shah@gmail.com",
//     "is_primary": false,
//     "height": 24,
//     "weight": 65,
//     "qb_id": "138286351",
//     "qb_login": "PN-1692456856.860762-93-0.280221598751635",
//     "qb_password": "97c3d1225aa2541c4fdc6f820dd8007f0791a968",
//     "date_of_birth": "1990-09-23",
//     "relationship": "brother",
//     "bmi": 1128.47,
//     "profile_pic": "https://s3.ap-south-1.amazonaws.com/yolo.django.stg/media/2.png",
//     "mobile": "+917007844245",
//     "is_railway_employee": false,
//     "has_free_test": false,
//     "fingerprint": null,
//     "kiosk_id": "100"
// },
// "prescriptions": [],
// "appointment_number": 2,
// "status_comp": "missed",
// "appointment_str": "2nd",
// "has_started": false,

const dataPdf = [
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
  {
    name: 'pdf1',
  },
];

const PatientAppointmentCard = ({data}) => {
  const [expandedDoc, setExpandedDoc] = useState(false);

  const handlePressDoc = () => setExpandedDoc(!expandedDoc);
  const [expandedPres, setExpandedPres] = useState(false);

  const handlePressPres = () => setExpandedPres(!expandedPres);

  return (
    <View style={styles.card}>
      <View
        style={{
          paddingVertical: 10,
          // justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: responsiveWidth(4),
          flexDirection: 'row',
          borderBottomWidth: 1,
          borderBottomColor: Colors.borderColor,
        }}>
        <View style={styles.profileImage}>
          {data?.patient?.photo_url ? (
            <Avatar.Image
              source={{uri: data?.patient.photo_url}}
              size={responsiveWidth(18)}
            />
          ) : (
            <Avatar.Image source={AVATAR.dummy} size={responsiveWidth(18)} />
          )}
        </View>
        <View style={styles.profilesDetails}>
          <View style={{alignItems: 'flex-start'}}>
            <Text style={styles.title}>{data?.patient?.name}</Text>
            <View style={[styles.detailsContainer, {marginBottom: 2}]}>
              <PhoneIcon size={15} color={Colors.Gray} />
              <View style={styles.textContainer}>
                <Text style={styles.textContent}> {data?.patient?.mobile}</Text>
              </View>
            </View>

            <View style={styles.detailsContainer}>
              <EnvelopeIcon size={15} color={Colors.Gray} />
              <View style={styles.textContainer}>
                <Text style={styles.textContent}> {data?.patient?.email}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.appointmentDetailsContainer}>
        <View style={styles.flexRow}>
          <View style={styles.detailsContainer}>
            <View style={styles.iconContainer}>
              <UserIcon size={20} color={Colors.ForestGreen} />
            </View>
            <View style={styles.textContainer}>
              <Text
                style={{
                  color: Colors.DarkNavy,
                  fontWeight: 'bold',
                  fontSize: responsiveFontSize(1.3),
                }}>
                Gender
              </Text>
              <Text style={styles.text}> {data?.patient?.gender}</Text>
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <View style={styles.iconContainer}>
              <CalendarIcon size={20} color={Colors.ForestGreen} />
            </View>
            <View style={styles.textContainer}>
              <Text
                style={{
                  color: Colors.DarkNavy,
                  fontWeight: 'bold',
                  fontSize: responsiveFontSize(1.3),
                }}>
                Age
              </Text>
              <Text style={styles.text}> {data?.patient?.age}</Text>
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <View style={styles.iconContainer}>
              <FastImage resizeMode={FastImage.resizeMode.contain} source={ICON.relation} style={{height: 20, width: 20}} />
            </View>
            <View style={styles.textContainer}>
              <Text
                style={{
                  color: Colors.DarkNavy,
                  fontWeight: 'bold',
                  fontSize: responsiveFontSize(1.3),
                }}>
                Relationship
              </Text>

              <Text style={styles.text}>
                {data?.patient?.relationship
                  ? data?.patient?.relationship
                  : 'Not Mentioned'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PatientAppointmentCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: responsiveWidth(5),
    paddingBottom: 10,
    borderBottomColor: Colors.borderColor,
    borderBottomWidth: 1,
  },
  profileImage: {
    justifyContent: 'center',
    borderWidth: 2,
    alignSelf: 'center',
    borderColor: Colors.borderColor,
    borderRadius: responsiveWidth(15),
  },
  profilesDetails: {
    justifyContent: 'flex-start',
    marginLeft: responsiveWidth(3),
  },
  appointmentDetailsContainer: {},
  iconContainer: {
    backgroundColor: Colors.lightGreen,
    padding: 7,
    borderRadius: 50,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: responsiveWidth(23),
    height: responsiveWidth(23),
    borderRadius: responsiveWidth(15),
  },
  textContainer: {
    marginLeft: responsiveWidth(2),
  },
  text: {
    color: Colors.Gray,
    fontSize: responsiveFontSize(1.2),
  },
  title: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
  },
  subtitle: {
    fontSize: responsiveFontSize(1.5),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
  },
  textContent: {
    fontSize: responsiveFontSize(1.5),
    color: Colors.Gray,
  },
  timeContainer: {
    marginLeft: responsiveWidth(2),
    marginVertical: responsiveHeight(1),
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeSlot: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.DarkNavy,
    fontWeight: 'bold',
  },
  documentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  doc: {
    // flex: 1,
    width: responsiveWidth(20),
    backgroundColor: Colors.lightGreen,
    flexWrap: 'wrap',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    height: responsiveHeight(10),
  },
});
