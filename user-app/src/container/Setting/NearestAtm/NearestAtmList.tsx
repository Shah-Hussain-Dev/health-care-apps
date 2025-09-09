import GlassBlurWrapper from 'components/BlurView/GlassBlurWrapper';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { hexToRgba } from 'configs/Colors';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import { ICON } from 'images/Icon';
import React, { memo } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import IonIcon from 'react-native-vector-icons/Ionicons';
import MarkerMap from 'react-native-vector-icons/MaterialCommunityIcons';
type Props = {};

const NearestAtmList = ({
  item,
  index,
  healthCenters,
  callingFrom,
  location,
}: {
  item: any;
  index: any;
  healthCenters: any;
  callingFrom: string;
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
}) => {
  const openGoogleMaps = () => {
    const formattedAddress = item?.address.replace(/ /g, '+');
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${formattedAddress}`;
    Linking.canOpenURL(mapUrl).then(supported => {
      if (supported) {
        Linking.openURL(mapUrl);
      } else {
        console.error("Don't know how to open Google Maps.");
      }
    });
  };
  const {theme} = useTheme();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
    },
    cardContainer: {
      marginTop: 8,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      position: 'relative',
      height: responsiveHeight(80),
    },
    card: {
      borderRadius: responsiveWidth(2),
      height: 'auto',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      padding: 15,
      
    },
    subHeading: {
      fontSize: responsiveFontSize(1.5),
      color:theme.subText,
      marginVertical: 3,
    },
    time: {
      fontSize: responsiveFontSize(1.4),
      fontWeight: 'bold',
      color: Colors.BlueCrayola,
    },
    distance: {
      fontSize: responsiveFontSize(1.4),
      fontWeight: 'bold',
      color: theme.subText,
      // marginLeft: 5,
    },
    iconContainer: {
      borderRadius: 10,
      height: responsiveWidth(25),
      width: responsiveWidth(25),
      
      justifyContent: 'center',
      alignItems: 'center',
      padding: 2,

      backgroundColor: Colors.primary,
    },
    atmIcon: {
      height: '100%',
      width: '100%',
    },
    address: {
      height: 25,
      width: 25,
      tintColor: 'gray',
    },
    cardContent: {
      marginLeft: 20,
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flex: 1,
    },
    header: {
      alignItems: 'flex-start',
      marginTop: 20,
      paddingHorizontal: responsiveWidth(5),
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    contentLabel: {
      fontSize: responsiveFontSize(2),
      color: Colors.primary,
      textTransform: 'capitalize',
      // fontWeight: 'bold',
      fontFamily: Fonts.Regular,
    },
    subLabel: {
      color: Colors.Gray,
    },
  });
  return (
    <Pressable 
      style={[
        styles.card,
        callingFrom == 'home'
          ? {marginBottom: 5, marginHorizontal: 8, width: responsiveWidth(85)}
          : {width: '91%'},
        callingFrom == 'centers'
          ? index === healthCenters.length - 1
            ? {marginBottom: 40}
            : {marginBottom: 10}
          : null,
          {backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}
      ]}
      onPress={() => openGoogleMaps()}>
       
      <View style={styles.iconContainer}>
        <FastImage
          source={ICON.kiosk}
          style={styles.atmIcon}
         resizeMode={FastImage.resizeMode.contain}
        />
      </View>
      <View style={styles.cardContent}>
         {
          item?.atm_management_id ?  <View className='flex-row items-center justify-between mt-2 gap-2'>
           <CustomText style={[styles.subHeading, {color:Colors.primary,fontWeight:'bold',fontSize:responsiveFontSize(1.8)}]}>
           ATM ID : {item?.atm_management_id? item?.atm_management_id : null}
          </CustomText>
        </View>:null
        }
        {/* <CustomText style={styles.contentLabel} fontWeight='semibold'>{item?.block}</CustomText> */}
        <View style={{width: '100%'}}>
          <CustomText style={styles.subHeading}>
            {item?.address.length > 35
              ? item?.address.substring(0, 35) + '...'
              : item?.address}
          </CustomText>
         
        </View>
       
        
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            gap:10
          }}>
         <View className='flex-row items-center '>
           <MarkerMap
            name="map-marker"
            size={18}
            color={theme.subText}
          
          />
          <CustomText style={styles.distance}>
            {item?.distance < 1
              ? (item?.distance * 1000)?.toFixed(0) + 'm'
              : item?.distance?.toFixed(1) + 'Km'}
          </CustomText>
         </View>
          <Pressable
          className="flex-row gap-x-1   items-center  px-2 ml-2   border   rounded-full "
          onPress={() => openGoogleMaps()}
          style={{borderColor: Colors.Malachite,paddingVertical:3,backgroundColor:hexToRgba(Colors.Malachite,0.2)}}
          >
          <IonIcon name="paper-plane" color={ Colors.Malachite} />
          <CustomText
            style={{color:  Colors.Malachite, fontSize: responsiveFontSize(1.2)}}>
            Get Direction
          </CustomText>
        </Pressable>
        </View>
       
      </View>
    </Pressable>
  );
};

export default memo(NearestAtmList);
