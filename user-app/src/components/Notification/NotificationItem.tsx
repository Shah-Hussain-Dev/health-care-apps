import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Layout from 'elements/Layout/Layout';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {BellAlertIcon, TrashIcon} from 'react-native-heroicons/solid';
import {Colors} from 'configs';
import Loader from 'components/Loader/Loader';
import {Avatar, Badge} from 'react-native-paper';
import Header from 'components/Header/Header';

export enum NotificationEnum {
  ACCOUNT = 'ACCOUNT',
  MESSAGE = 'MESSAGE',
  PAYMENT = 'PAYMENT',
  PHONE = 'PHONE',
  SCHEDULE = 'SCHEDULE',
}

const NotificationItem = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    getNotifications();
  }, []);

  const getNotifications = async () => {
    setLoading(true);
    try {
      const response = await apiCallWithHeader('notifications', 'POST');
      setNotifications(response.data.notifications);
   
      // setTimeout(() => {}, 1000);
    } catch (error) {
      // console.log('Error:', error);
     
    } finally{
      setLoading(false);
    }
  };
  return (
    <Layout style={styles.container}>
      <View style={styles.header}>
        <Header title={'Notifications'} />
      </View>
      <View style={styles.main}>
        <View style={styles.notification}>
          <View>
            <Text style={styles.headerTitle}>
              All Notifications ({notifications && notifications.length}){' '}
            </Text>
          </View>
          <TouchableOpacity style={styles.clearAll}>
            <Text style={styles.clearLabel}>Clear All</Text>
            <TrashIcon size={17} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={notifications}
          renderItem={({item}) => (
            <TouchableOpacity style={styles.cards}>
              <View>
                <Avatar.Image
                  size={responsiveWidth(12)}
                  source={{uri: `${item?.doctor.profile_pic}`}}
                />
              </View>
              <View style={styles.cardText}>
                <Text>{`${item.text} with ${item.doctor.name} at ${item.start_time} on ${item.time}`}</Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id}
        />
      </View>
      <Loader loading={loading} />
    </Layout>
  );
};

export default NotificationItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(6),
  },
  notificationContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveHeight(2),
    width: responsiveWidth(88),
  },
  headerTitle: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    color: Colors.Dark,
    elevation: 4,
  },
  main: {
    marginTop: responsiveHeight(2),
  },
  notification: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearAll: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearLabel: {
    fontSize: responsiveFontSize(1.9),
    marginRight: responsiveHeight(0.7),
  },
  header: {
    marginTop: StatusBar.currentHeight,
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderColor,
    backgroundColor: Colors.White20,
    paddingVertical: responsiveHeight(1),
    paddingHorizontal: responsiveHeight(1),
    borderRadius: 10,
    // marginBottom: responsiveHeight(1.5),
    marginTop: responsiveHeight(1.8),
  },
  cardText: {
    width: responsiveWidth(70),
    marginLeft: 10,
  },
});
