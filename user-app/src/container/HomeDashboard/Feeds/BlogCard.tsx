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
import { useTheme } from 'configs/theme/ThemeProvider';

const BlogCard = (props:any) => {
  const {navigate} = useNavigation<StackNavigation>();
  var momentDate = moment(props.date);
  const {theme,isDarkMode} = useTheme();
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
    style={{borderRadius:10}}
      className={`w-[90%] mt-1 flex-row items-center self-center mb-4 p-3 ${theme.bgClass}`}
      onPress={() => navigate('FeedsDetails', {data: props.data})}
      >
      <Image
        source={{
          uri: isImage,
        }}
        style={styles.card}/>
    
      <View style={styles.contentContainer}>
          <View
            style={{
              zIndex: 99,
              paddingVertical: 5,
              paddingHorizontal: 10,
              borderRadius: 10,
            }}>
            <Text numberOfLines={3} style={[styles.title,{color:theme.headingText}]}>
              {props.title}
            </Text>
            <Text numberOfLines={3} style={[styles.readMoreText,{color:Colors.primary}]}>
              Read More...
            </Text>
          </View>
        </View>
    </Pressable>
  );
};

export default BlogCard

const styles = StyleSheet.create({
  cardContainer: {},
  card: {
    flexDirection: 'row',
    flex:0.7,
    // padding: 14,
    // marginBottom: 10,
    // marginHorizontal: 20,
    height: responsiveHeight(15),
    borderRadius:10,
    width:"100%",
    resizeMode:"stretch",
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
    paddingLeft:10,
    
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readMore: {
    marginTop: 5,
    backgroundColor: Colors.secondary,
    padding: 5,
    borderRadius: 5,
    elevation: 3,
  },
  readMoreText: {
    fontSize: 10,
    fontWeight: 'bold',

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
    // color: Colors.Dark,
    fontFamily: Fonts.SemiBold,
    fontSize: responsiveFontSize(1.8),
  },

});


