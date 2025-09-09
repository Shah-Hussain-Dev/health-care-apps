// import {
//   ImageBackground,
//   Linking,
//   ScrollView,
//   StyleSheet,
//   Text,
//   ToastAndroid,
//   View,
// } from 'react-native';
// import React, {useEffect, useState} from 'react';
// import {List, DefaultTheme, MD3Colors} from 'react-native-paper';
// import axios from 'axios';
// import {
//   responsiveFontSize,
//   responsiveHeight,
// } from 'react-native-responsive-dimensions';
// import {Colors} from 'configs';
// import MiniLoader from 'components/Loader/MiniLoader';

// import Headset from 'react-native-vector-icons/FontAwesome6';
// import Whatsapp from 'react-native-vector-icons/FontAwesome';
// import Website from 'react-native-vector-icons/Feather';
// import Twitter from 'react-native-vector-icons/AntDesign';
// import Facebook from 'react-native-vector-icons/Ionicons';
// import LinkedIn from 'react-native-vector-icons/Ionicons';
// import Instagram from 'react-native-vector-icons/AntDesign';
// import useLoadTheme from 'hooks/useLoadTheme';
// import {useTheme} from 'configs/theme/ThemeProvider';
// import {BACKGROUND_IMAGE} from 'images/Image/background';
// import { useTranslation } from 'react-i18next';
// type Props = {};
// type ContactUsProps = {
//   title: string;
//   type: string;
//   icon: JSX.Element;
//   description: string;
// };
// const ContactUs = (props: Props) => {
//   const [expanded, setExpanded] = useState<boolean>(true);
//   const {t} = useTranslation();
//   const [loading, setLoading] = useState<boolean>(false);
//   const {theme, toggleTheme, isDarkMode} = useTheme();

//   const ContactUsData: ContactUsProps[] = [
//     {
//       title: t('screens.contact_us.contact_data.customer_service'),
//       type: 'mail',
//       icon: <Headset name="headset" color={Colors.primary} size={28} />,
//       description: 'hello@yolohealth.in',
//     },
//     {
//       title: t('screens.contact_us.contact_data.whatsapp'),
//       type: 'number',
//       icon: <Whatsapp name="whatsapp" color={Colors.primary} size={28} />,
//       description: '+91-8655607539',
//     },
//     {
//       title: t('screens.contact_us.contact_data.website'),
//       type: 'website',
//       icon: <Website name="globe" color={Colors.primary} size={28} />,
//       description: 'https://yolohealth.in/',
//     },
//     {
//       title:  t('screens.contact_us.contact_data.facebook'),
//       type: 'website',
//       icon: <Facebook name="logo-facebook" color={Colors.primary} size={28} />,
//       description: 'https://www.facebook.com/YoloHealthIn',
//     },
//     {
//       title:t('screens.contact_us.contact_data.instagram'),
//       type: 'website',
//       icon: <Instagram name="instagram" color={Colors.primary} size={28} />,
//       description: 'https://www.instagram.com/yolohealthin',
//     },
//     {
//       title: t('screens.contact_us.contact_data.twitter'),
//       type: 'website',
//       icon: <Twitter name="twitter" color={Colors.primary} size={28} />,
//       description: 'https://twitter.com/YoloHealth_In',
//     },
//     {
//       title: t('screens.contact_us.contact_data.linkedin'),
//       type: 'website',
//       icon: <LinkedIn name="logo-linkedin" color={Colors.primary} size={28} />,
//       description: 'https://www.linkedin.com/company/yolo-health/about',
//     },
//   ];

//   const openLink = async (item: ContactUsProps) => {
//     try {
//       const isSupported = await Linking.canOpenURL(item?.description);
//       if (isSupported) {
//         if (item.type === 'website') {
//           await Linking.openURL(item?.description);
//         }
//       } else if (item.type === 'mail') {
//         await Linking.openURL(`mailto:${item?.description}`);
//       } else if (item.type === 'number') {
//         await Linking.openURL(`whatsapp://send?phone=${item?.description}`);
//       } else {
//         ToastAndroid.show('Link is not able to open', ToastAndroid.SHORT);
//       }
//     } catch (error) {}
//   };

//   const handlePress = () => setExpanded(!expanded);
//   return (
//     <ScrollView showsVerticalScrollIndicator={false}>
//       <ImageBackground
//         source={
//           isDarkMode
//             ? BACKGROUND_IMAGE.bg_full_black
//             : BACKGROUND_IMAGE.light_b_1
//         }
//         style={{flex: 1, height: responsiveHeight(100)}}
//         blurRadius={10}
//         className="  pt-6 px-2">
//         {loading ? (
//           <MiniLoader />
//         ) : (
//           ContactUsData?.map((item, index) => (
//             <View
//               style={{
//                 // borderWidth: 1,
//                 backgroundColor: theme?.glassBackground,
//                 marginHorizontal: 20,
//                 marginBottom: 10,
//               }}
//               key={index}>
//               <List.Accordion
//                 rippleColor={Colors.White20}
//                 titleNumberOfLines={2}
//                 titleStyle={{
//                   fontSize: responsiveFontSize(1.8),
//                   color: theme?.text,
//                 }}
//                 style={{
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                   backgroundColor: theme?.glassBackground,
//                 }}
//                 title={item?.title}
//                 left={props => <View className="mt-1 ml-3">{item.icon}</View>}>
//                 <List.Item
//                   title={item?.description}
//                   titleStyle={{
//                     textAlign: 'justify',
//                     fontSize: responsiveFontSize(1.8),
//                     paddingTop: 25,
//                     marginTop: -30,
//                     marginLeft: -10,
//                     color: Colors.primary,
//                   }}
              
//                   style={{backgroundColor: theme?.glassBackground}}
//                   onPress={() => openLink(item)}
//                   descriptionNumberOfLines={4}
//                   titleNumberOfLines={10}
//                 />
//               </List.Accordion>
//             </View>
//           ))
//         )}
//       </ImageBackground>
//     </ScrollView>
//   );
// };

// export default ContactUs;

// const styles = StyleSheet.create({});

import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'react-native-linear-gradient';
import { ImageBackground, StatusBar } from 'react-native';

import React from 'react';
import { Dimensions, Linking, ScrollView, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Feather';  
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import {useTheme} from 'configs/theme/ThemeProvider';
import { Colors } from 'configs';
import { hexToRgba } from 'configs/Colors';
import { useTranslation } from 'react-i18next';
const { width } = Dimensions.get('window');

type ContactUsProps = {
  title: string;
  type: 'mail' | 'number' | 'website';
  icon: React.ReactNode;
  description: string;
  category: 'support' | 'social' | 'contact';
  color?: string;
};


const ICON_SIZE =  responsiveHeight(3);



const ContactUs = () => {
  const navigation = useNavigation();
  const {theme,isDarkMode} = useTheme();
  const {t} = useTranslation();
const ContactUsData: ContactUsProps[] = [
  { 
    title: t('screens.contact_us.contact_data.customer_service'),
    type: 'mail', 
    icon: <Icon name="mail" size={24} color={Colors.White}/>, 
    description: 'support@yolohealth.in',
    category: 'support',
    color: hexToRgba('#3b82f6',0.3)
  },
  { 
    title: t('screens.contact_us.contact_data.whatsapp'),
    type: 'number', 
    icon: <Icon name="message-circle" size={24} color={Colors.White}/>, 
    description: '+91-8655607539',
    category: 'support',
    color: hexToRgba('#10b981',0.3)
  },
  { 
    title: 'Call Us', 
    type: 'number', 
    icon: <Icon name="phone" size={24} color={Colors.White}/>, 
    description: '+91-9168586666',
    category: 'contact',
    color:  hexToRgba('#f59e0b',0.3)
  },
  { 
    title: 'Official Website', 
    type: 'website', 
    icon: <Icon name="globe" size={24} color={Colors.White}/>, 
    description: 'https://yolohealth.in/',
    category: 'contact',
    color:hexToRgba('#6366f1',0.3)
  },
  { 
    title: 'Facebook', 
    type: 'website', 
    icon:<FontAwesome name="facebook" size={24} color={Colors.White} />, 
    description: 'https://www.facebook.com/YoloHealthIn',
    category: 'social',
    color: hexToRgba('#1877f2',1)
  },
  { 
    title: 'Instagram', 
    type: 'website', 
    icon: <FontAwesome name="instagram" size={24}color={Colors.White} />, 
    description: 'https://www.instagram.com/yolohealthin/',
    category: 'social',
    color: hexToRgba('#e4405f',1)
  },
  { 
    title: 'Twitter', 
    type: 'website', 
    icon: <FontAwesome name="twitter" size={24} color={Colors.White}/>, 
    description: 'https://twitter.com/YoloHealth_In',
    category: 'social',
    color:hexToRgba('#1da1f2' ,1)
  },
  { 
    title: 'LinkedIn', 
    type: 'website', 
    icon:<FontAwesome name="linkedin" size={24} color={Colors.White} />, 
    description: 'https://www.linkedin.com/company/yolo-health/about',
    category: 'social',
    color:  hexToRgba('#0a66c2' ,1)
  },
];
  const openLink = async (item: ContactUsProps) => {
    try {
      const isSupported = await Linking.canOpenURL(item?.description);
      if (isSupported) {
        if (item.type === 'website') {
          await Linking.openURL(item?.description);
        }
      } else if (item.type === 'mail') {
        await Linking.openURL(`mailto:${item?.description}`);
      } else if (item.type === 'number') {
        if (item.title.includes('WhatsApp')) {
          await Linking.openURL(`whatsapp://send?phone=${item?.description.replace(/[^0-9]/g, '')}`);
        } else {
          await Linking.openURL(`tel:${item?.description}`);
        }
      } else {
        ToastAndroid.show('Link is not able to open', ToastAndroid.SHORT);
      }
    } catch {
      ToastAndroid.show('Failed to open link', ToastAndroid.SHORT);
    }
  };

  const supportItems = ContactUsData.filter(item => item.category === 'support');
  const contactItems = ContactUsData.filter(item => item.category === 'contact');
  const socialItems = ContactUsData.filter(item => item.category === 'social');
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors.background,
  },
  headerGradient: {
    paddingBottom: responsiveHeight(1),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical:  responsiveHeight(2),
    paddingTop:  responsiveHeight(5),
  },
  backButton: {
    marginRight: responsiveWidth(3),
    padding: responsiveWidth(2),
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: responsiveWidth(2),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: responsiveHeight(4),
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(4),
  },
  heroIconContainer: {
    width: responsiveHeight(8),
    height: responsiveHeight(8),
    borderRadius: 40,
    backgroundColor:theme.glassBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: responsiveHeight(2),
    // shadowColor: '#f59e0b',
    // shadowOffset: { width: 0, height: 8 },
    // shadowOpacity: 0.3,
    // shadowRadius: 16,
    // elevation: 8,
  },
  heroTitle: {
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: responsiveHeight(1),
  },
  heroSubtitle: {
    
    lineHeight: responsiveHeight(2.5),
    color:theme.subText,
    textAlign: 'center',
    maxWidth: '90%',
  },
  quickActionsContainer: {
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: responsiveWidth(3),
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  quickActionGradient: {
    paddingVertical: responsiveHeight(2.5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    
    fontWeight: '600',
    color: '#ffffff',
    marginTop: responsiveHeight(0.8),
  },
  section: {
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(3),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  sectionIconContainer: {
    width: responsiveHeight(4),
    height: responsiveHeight(4),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(3),
  },
  sectionTitle: {
    
    fontWeight: '700',
    color:theme.headingText,
    marginBottom: responsiveHeight(1),
  },
  sectionSubtitle: {
    
    color:theme.subText,
    marginBottom: responsiveHeight(1.5),
    marginLeft: responsiveWidth(1),
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.glassBackground,
    borderRadius: 16,
    borderWidth:1,
    borderColor:theme.borderTransparent,
    padding: responsiveWidth(4),
    marginBottom: responsiveHeight(1.5),
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 8,
    // elevation: 3,
    // borderLeftWidth: 4,
    // borderLeftColor: 'transparent',
  },
  cardIconContainer: {
    width: responsiveHeight(5),
    height: responsiveHeight(5),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveWidth(4),
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    
    fontWeight: '600',
    color:theme.headingText,
    marginBottom: responsiveHeight(0.3),
  },
  cardDescription: {
    
    color:theme.subText,
    marginBottom: responsiveHeight(0.5),
  },
  cardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.glassBackground,
    borderWidth:1,
    borderColor:theme.borderTransparent,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(0.3),
    borderRadius: 12,
    marginTop:3
  },
  cardBadgeText: {
    fontSize:responsiveFontSize(1.5),
    color: theme.headingText,
    fontWeight: '500',
  },
  cardArrow: {
    marginLeft: responsiveWidth(2),
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: responsiveWidth(3),
    alignItems:'center',
    justifyContent:'center'
  },
  socialCard: {
    width:responsiveWidth(40),
    borderRadius: 16,
    overflow: 'hidden',

    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.15,
    // shadowRadius: 12,
    // elevation: 6,
    marginBottom: responsiveHeight(1.5),
  },
  socialCardGradient: {
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(3),
    alignItems: 'center',
  },
  socialIconContainer: {
    marginBottom: responsiveHeight(1),
  },
  socialCardTitle: {
    
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: responsiveHeight(0.3),
  },
  socialCardDescription: {
    
    color: 'rgba(255, 255, 255, 0.8)',
  },
  businessHoursCard: {
    backgroundColor:theme.glassBackground,

    borderRadius: 16,
    marginHorizontal: responsiveWidth(4),
    padding: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 8,
    // elevation: 3,
    borderWidth: 1,
    borderColor:theme.borderTransparent,
  },
  businessHoursHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1.5),
  },
  businessHoursTitle: {
    
    fontWeight: '600',
    color:theme.headingText,
    marginLeft: responsiveWidth(2),
  },
  businessHoursContent: {
    gap: responsiveHeight(0.8),
  },
  businessHoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  businessHoursDay: {
    
    color:theme.headingText,
    fontWeight: '500',
  },
  businessHoursTime: {
    
    color:theme.headingText,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
    paddingHorizontal: responsiveWidth(4),
  },
  footerText: {
    
    fontWeight: '600',
    color:theme.headingText,
    marginBottom: responsiveHeight(0.5),
  },
  footerSubtext: {
    
    color: theme.subText,
    textAlign: 'center',
  },
});
  return (
   
      <ScrollView showsVerticalScrollIndicator={false}>
     <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1,paddingBottom:responsiveHeight(5)}}
        blurRadius={10}
        className="  pt-6 px-2">
                 {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
           <Icon name="heart" size={24} color="red" />
          </View>
          <Text style={[styles.heroTitle,{color:theme.headingText}]}>We'd Love to Hear from You!</Text>
          <Text style={styles.heroSubtitle}>
            Get in touch with our team for support, feedback, or any questions you may have.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard} onPress={() => openLink(supportItems[0])}>
              <LinearGradient
                colors={['#3b82f6', '#1d4ed8']}
                style={styles.quickActionGradient}
              >
               <Icon name="mail" size={24} color={Colors.White}/>
                <Text style={styles.quickActionText}>Email Us</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} onPress={() => openLink(supportItems[1])}>
              <LinearGradient
                colors={['#10b981', '#059669']}
                style={styles.quickActionGradient}
              >
              <Icon name="message-circle" size={24} color={Colors.White}/>
                <Text style={styles.quickActionText}>WhatsApp</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: theme.glassBackground }]}>
             <MaterialIcons name="headset" size={20} color={Colors.White}/>

            </View>
            <Text style={styles.sectionTitle}>Customer Support</Text>
          </View>
          
          {supportItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.contactCard} 
              activeOpacity={0.8} 
              onPress={() => openLink(item)}
            >
              <View style={[styles.cardIconContainer, { backgroundColor: item.color }]}>
                {item.icon}
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.cardBadgeText}>Tap to contact</Text>
                </View>
              </View>
              <View style={styles.cardArrow}>
               <Icon name="send" size={24} color={Colors.White}/>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: theme.glassBackground }]}>
             <Icon name="globe" size={20} color={Colors.White}/>
            </View>
            <Text style={styles.sectionTitle}>Contact Information</Text>
          </View>
          
          {contactItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.contactCard} 
              activeOpacity={0.8} 
              onPress={() => openLink(item)}
            >
              <View style={[styles.cardIconContainer, { backgroundColor: item.color }]}>
                {item.icon}
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <View style={styles.cardBadge}>
                  <Text style={styles.cardBadgeText}>Visit now</Text>
                </View>
              </View>
              <View style={styles.cardArrow}>
              <Icon name="send" size={24} color={Colors.White}/>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: theme.glassBackground }]}>
             <Icon name="heart" size={20} color="red" />
            </View>
            <Text style={styles.sectionTitle}>Follow Us</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Stay connected on social media</Text>
          
          <View style={styles.socialGrid}>
            {socialItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.socialCard} 
                activeOpacity={0.8} 
                onPress={() => openLink(item)}
              >
                <LinearGradient
                  colors={[item.color || Colors.primary, item.color || Colors.primary]}
                  style={styles.socialCardGradient}
                >
                  <View style={styles.socialIconContainer}>
                    {item.icon}
                  </View>
                  <Text style={styles.socialCardTitle}>{item.title}</Text>
                  <Text style={styles.socialCardDescription}>Follow us</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Business Hours Card */}
        <View style={styles.businessHoursCard}>
          <View style={styles.businessHoursHeader}>
         <Icon name="clock" size={24} color={Colors.White}/>
            <Text style={styles.businessHoursTitle}>Business Hours</Text>
          </View>
          <View style={styles.businessHoursContent}>
            <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Monday - Friday</Text>
              <Text style={styles.businessHoursTime}>9:00 AM - 6:30 PM</Text>
            </View>
            {/* <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Saturday</Text>
              <Text style={styles.businessHoursTime}>9:00 AM - 4:00 PM</Text>
            </View> */}
            {/* <View style={styles.businessHoursRow}>
              <Text style={styles.businessHoursDay}>Sunday</Text>
              <Text style={styles.businessHoursTime}>Closed</Text>
            </View> */}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>YoloHealth Plus Team</Text>
          <Text style={styles.footerSubtext}>
            We're here to help you on your health journey
          </Text>
        </View>
          </ImageBackground>
        
 
      </ScrollView>
   
  );
};



export default ContactUs;