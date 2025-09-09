import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Layout from 'elements/Layout/Layout';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {useTheme} from 'configs/ChangeTheme';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {getStatusBarHeightForAll} from 'style/Theme';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import scale from 'utils/scale';
import DoctorAppointmentDetailCard from 'components/AppointmentCard/DoctorAppointmentDetailCard';
import PatientAppointmentCard from 'components/AppointmentCard/PatientAppointmentCard';
import {Colors} from 'configs';
import {
  Modal,
  Portal,
  Button,
  PaperProvider,
  Divider,
} from 'react-native-paper';
import {ClockIcon} from 'react-native-heroicons/outline';
import moment from 'moment';
import {height} from 'configs/Const';
import {IMAGE} from 'images/Image';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {useRoute} from '@react-navigation/native';
import Loader from 'components/Loader/Loader';



const AppointmentDetails = () => {
  const {theme} = useTheme();
  const [visible, setVisible] = useState(false);
  const [showDocuments, setShowDocuments] = useState([]);
  const [showPrescriptions, setPhowPrescriptions] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const route = useRoute();
  const getAllAppointmentsDetails = async () => {
    try {
      const response = await apiCallWithHeader(
        'appointment_details_full',
        'POST',
        {id: route.params.id},
      );

      setAppointments(response.data);
    } catch (error) {}
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
    getAllAppointmentsDetails();
  }, []);
  const formatTime = time => {
    if (time) {
      var [hours, minutes, seconds] = time.split(':');
      var period = 'PM';
      hours = parseInt(hours);
      if (hours === 0) {
        hours = 12;
      } else if (hours > 12) {
        hours = hours - 12;
        period = 'PM';
      }
    }
    let formattedTime = hours + ':' + minutes + ':' + period;
    return formattedTime;
  };
  const showModal = title => {
    if (title === 'documents') {
      setVisible(true);
      setShowDocuments(appointments.prescriptions);
    } else if (title === 'prescriptions') {
      setVisible(true);
      setShowDocuments(appointments.documents);
    }
  };
  const hideModal = () => setVisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    padding: 20,
    width: '90%',
    alignSelf: 'center',
    // height: '80%',
    height: responsiveHeight(60),
    borderRadius: 10,
  };

  return (
    <PaperProvider>
      {!loading && (
        <View style={styles.container}>
          <View style={styles.header}>
            <ButtonIconHeader
              title={'Appointments Details'}
              tintColor={theme.text}
            />
          </View>
          <View style={styles.appointmentTime}>
            <View style={{marginBottom: 10}}>
              <Text style={styles.title}>Appointment Time</Text>
            </View>
            <View style={styles.timeContainer}>
              <View style={{width: '100%'}}>
                <TouchableOpacity
                  style={{
                    backgroundColor: Colors.Red,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 10,
                    elevation: 3,
                  }}>
                  <Text style={styles.timeSlot}>
                    {/* {moment(appointments.str_date).format('D MMMM YYYY')} */}
                    {appointments.str_date}
                  </Text>
                  <Text style={styles.timeSlot}>
                    {formatTime(appointments?.start_time)} -{' '}
                    {formatTime(appointments?.end_time)}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* <View>
          <Text style={{color: Colors.Red, fontWeight: 'bold'}}>
            Token No: {appointments.appointment_str}
          </Text>
        </View> */}
          </View>
          <View style={styles.doctorProfile}>
            <DoctorAppointmentDetailCard data={appointments?.doctor} />
          </View>
          {/* Main Section */}
          <View style={styles.main}>
            <View style={styles.flexRow}>
              <Text style={styles.title}>User Details</Text>
            </View>
            <Divider />
            <View>
              <PatientAppointmentCard data={appointments} />
              <View style={styles.documentContainer}>
                {showDocuments.length > 0 && (
                  <Button
                    disabled={showDocuments.length > 0 ? false : true}
                    style={styles.buttons}
                    onPress={() => showModal('prescriptions')}>
                    <Text
                      style={{
                        color: Colors.White,
                        fontSize: responsiveFontSize(2),
                      }}>
                      Prescriptions
                    </Text>
                  </Button>
                )}
                {showDocuments.length > 0 && (
                  <Button
                    style={styles.buttons}
                    onPress={() => showModal('documents')}
                    disabled={showDocuments.length > 0 ? false : true}>
                    <Text
                      style={{
                        color: Colors.White,
                        fontSize: responsiveFontSize(2),
                      }}>
                      Documents
                    </Text>
                  </Button>
                )}
              </View>
            </View>
          </View>
          <Portal>
            <Modal
              visible={visible}
              onDismiss={hideModal}
              contentContainerStyle={containerStyle}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.documentContainer}>
                  {showDocuments.map((item, index) => (
                    <TouchableOpacity style={styles.doc} key={index}>
                      <Image
                        source={IMAGE.dummyPdf}
                        style={{width: '100%', height: '100%'}}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </Modal>
          </Portal>
        </View>
      )}
      <Loader loading={loading} />
    </PaperProvider>
  );
};

export default AppointmentDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  header: {
    alignItems: 'flex-start',
    marginTop: 17,
    paddingHorizontal: responsiveWidth(5),
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginVertical: 13,
  },
  appointmentTime: {
    // flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // position: 'absolute',
    // top: 0,
    marginTop: 10,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 50,
  },
  text: {
    fontSize: 20,
  },
  title: {
    fontSize: responsiveFontSize(2.5),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
    textAlign: 'center',
  },
  main: {
    width: '100%',
    flex: 1,
    alignSelf: 'center',
    height: 'auto',
    marginTop: scale(4),
    backgroundColor: '#fff',
  },
  doc: {
    width: responsiveWidth(20),
    backgroundColor: Colors.lightGreen,
    flexWrap: 'wrap',
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 10,
    height: responsiveHeight(10),
  },
  doctorProfile: {
    marginTop: scale(10),
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  timeSlot: {
    fontSize: responsiveFontSize(2),
    color: Colors.White,
    fontWeight: 'bold',
  },
  documentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginVertical: responsiveHeight(2),
  },
  buttons: {
    width: responsiveWidth(40),
    height: responsiveHeight(5),
    // borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    borderRadius: 4,
    borderWidth: 1,
    // borderColor: Colors.borderColor,
  },
});
