import React, {useRef, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  useWindowDimensions,
  Pressable,
  Linking,
  Image,
  TouchableWithoutFeedbackComponent,
  ImageBackground,
} from 'react-native';
import {Card, Title, Paragraph, Chip, Badge, Button} from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import RenderHtml from 'react-native-render-html';
import moment from 'moment';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Colors, Routes} from 'configs';
import RBSheet from 'react-native-raw-bottom-sheet';
import {ScrollView} from 'react-native';
import Fonts from 'configs/Fonts';
import {useNavigation} from '@react-navigation/native';
import { StackNavigation } from 'navigation';

const PostCard = (props:any) => {

  const {navigate} = useNavigation<StackNavigation>();
  var momentDate = moment(props.date);
  var currentDate = moment().format('YYYY-MM-DD');
  var formattedDateTime = momentDate.isSame(currentDate, 'day')
    ? 'Today, ' + momentDate.format('hh:mm A')
    : momentDate.format('MMM DD, hh:mm A');

  const openWebsiteLink = (url:string) => {
    Linking.openURL(url).catch(err =>
      console.error('Error opening URL: ', err),
    );
  };

  const isImage = (props?.data?._embedded?.['wp:featuredmedia']?.[0]?.source_url !==null && props?.data?._embedded?.['wp:featuredmedia']?.[0]?.source_url) ? props?.data?._embedded?.['wp:featuredmedia']?.[0]?.source_url: "https://static.toiimg.com/thumb/msid-96339961,width-960,height-1280,resizemode-6.cms"
  return (
    <Pressable
    style={{elevation:4}}
      className="w-[90%]  self-center mb-4 bg-white rounded-lg "
      onPress={() => navigate('FeedsDetails', {data: props.data})}>
      <Image
        
        source={{
          uri: isImage,
        }}
        style={styles.card}/>
      
        {/* <View style={styles.overlay} /> */}
      {/* </ImageBackground> */}
      <View style={styles.contentContainer}>
          <View
            style={{
              
              // position: 'absolute',
              // bottom: 10,
              zIndex: 99,
              paddingVertical: 5,
              paddingHorizontal: 10,
              // backgroundColor: 'rgba(0,0,0,0.5)',
              borderRadius: 10,
            }}>
            <Text numberOfLines={3} style={styles.title}>
              {props.title}
            </Text>
           
          </View>
        </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  cardContainer: {},
  card: {
    flexDirection: 'row',
    padding: 14,
    marginBottom: 10,
    marginHorizontal: 20,
    height: responsiveHeight(30),
    borderTopRightRadius:10,
    borderTopLeftRadius:10,
    width:"100%",
    resizeMode:"cover",
    alignSelf: 'center',
    
    
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    // width: '100%',
    borderRadius: 10,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'flex-start',
    paddingRight: 10,
    paddingBottom:10,
    
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readMore: {
    // marginLeft: 10,
    marginTop: 5,
    backgroundColor: Colors.secondary,
    padding: 5,
    borderRadius: 5,
    elevation: 3,
  },
  readMoreText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
  },

  image: {
    height: '100%',
    width: '100%',
    borderRadius: 12,
  },
  timeStamp: {
    color: Colors.Dark,
    fontFamily: Fonts.SemiBold,
  },
  title: {
    color: Colors.Dark,
    fontFamily: Fonts.SemiBold,
    fontSize: responsiveFontSize(1.4),
  },
});

export default PostCard;
