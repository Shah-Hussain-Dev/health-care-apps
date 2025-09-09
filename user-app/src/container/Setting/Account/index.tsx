import { useNavigation } from '@react-navigation/native';
import { Colors, Routes } from 'configs';
import { ICON } from 'images/Icon';
import React, {
  memo,
  useRef,
  useState
} from 'react';
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  StatusBar,
  Modal,
  Dimensions
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import EditIcon from "react-native-vector-icons/FontAwesome6";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import {
  removeCurrentUser,
  removeItem
} from 'utils/localStorage/asynStorage';

import AvatarComponent from 'components/Avatar/AvatarComponent';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import MiniLoader from 'components/Loader/MiniLoader';
import { CustomText } from 'components/Text/CustomText';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';

import { clearCurrentUser } from 'redux/reducers/currentUserSlice';
import {
  setEmailAddress,
  setMobileNumber,
} from 'redux/reducers/registrationSlice';
import { currentUserType } from 'type/usersTypes';
import { apiCallWithHeader } from 'utils/api/apiCall';
import Footer from 'components/Footer/Footer';

import { Button } from 'react-native';
import { LanguageSwitcher } from 'components/LanguageBottomSheet/LanguageSwitcher';
import { getStoredLanguage } from 'i18n/i18n';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { 
  FadeInUp,
} from 'react-native-reanimated';
import AccountItems from './AccountItems';
import LogoutModal from 'components/Modals/LogoutModal';
import {useDispatch, useSelector} from 'react-redux';
import { RootState } from 'redux/store/store';
import {useTranslation} from "react-i18next";
import {styles} from "./accountStyles";

const Account = memo(() => {
  const navigation = useNavigation<StackNavigation>();
  const {navigate} = navigation;
  const [toggleValue, setToggleValue] = useState<boolean>(false);
  const [isBlurred, setIsBlurred] = useState<boolean>(false);
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);
  const {t} = useTranslation();
  const languageSheetRef = useRef(null);
  const scrollRef = useRef(null);
 
 const currentUserData = useSelector(
     (state: RootState) => state.currentUser.currentUser,
   );

  const dispatch = useDispatch();

  const Logout = async () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = async () => {
    setShowLogoutModal(false);
    try {
      await removeItem('token');
      await removeItem('location');
      dispatch(setEmailAddress(''));
      dispatch(setMobileNumber(''));
      dispatch(clearCurrentUser());
      await removeCurrentUser(); 
      navigate("Login");
      navigation.reset({
        index: 0,
        routes: [{name: Routes.Login}],
      });
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };

  const menuSections = [
    {
      title: "Profile",
      items: [
        {
          icon: ICON.user,
          name: t('navigation.my_profile'),
          onPress: () => navigate("UserProfile", {currentUser: currentUserData}),
          color: "#4F46E5"
        },
        {
          icon: ICON.medical_records,
          name: t('navigation.my_records'),
          route: Routes.Reports,
          color: "#059669"
        },
        {
          icon: ICON.members,
          name: t('navigation.family_members'),
          onPress: () => navigate('FamilyMembersAccount'),
          color: "#DC2626"
        },
         {
          icon: ICON.healthInterest,
          name: t('navigation.health_interests'),
          route: Routes.Symptoms,
          params: "accounts",
          onPress: () => navigate("Symptoms", { name: "accounts" }), // <-- pass params here
          color: "#F59E0B"
        },
         {
          icon: ICON.medical_records,
          name: t('navigation.upload_reports'),
          route: Routes.DocumentsListScreen,
          color: "#10B981"
        },
        //   {
        //   icon: ICON.healthInterest,
        //   name: "Health Summary",
        //   route: Routes.HealthSummary,
        //   params: "accounts",
        //   color: "#F59E0B"
        // }
      ]
    },
    {
      title: "Settings",
      items: [
        {
          icon: ICON.translate,
          name: t('navigation.change_language'),
          onPress: () => languageSheetRef.current?.open(),
          color: "#7C3AED"
        },
        {
          
          icon: ICON.nearby,
          name: t('navigation.nearest_centers'),
          route: Routes.NearestAtm,
          color: "#0891B2"
        },
        {
          icon: ICON.userTimeline,
          name: t('navigation.my_activities'),
          route: Routes.UserTimeline,
          color: "#EA580C"
        }
      ]
    },
   
    {
      title: "Support",
      items: [
        {
          icon: ICON.help,
          name: t('navigation.help_support'),
          route: Routes.HelpAndSupport,
          color: "#8B5CF6"
        },
        {
          icon: ICON.privacy,
          name: t('navigation.privacy_policy'),
          route: Routes.PrivacyPolicy,
          color: "#6B7280"
        },
        {
          icon: ICON.term,
          name: t('navigation.terms_conditions'),
          route: Routes.TermsAndConditions,
          color: "#6B7280"
        },
        {
          icon: ICON.home,
          name: t('navigation.about_us'),
          route: Routes.AboutUs,
          color: "#6366F1"
        }
      ]
    }
  ];

  return (
    <View style={styles.container}>
      <CustomStatusBar isBlurred={isBlurred} isDarkMode={true}/>
      
      <Animated.ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        scrollEventThrottle={16}
        bounces={false}
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Header with Gradient Background */}
        <LinearGradient
          colors={isDarkMode 
            ? ['#1e293b', '#0f172a', 'transparent'] 
            : ['#3b82f6', '#1e40af', 'transparent']
          }
          style={styles.headerGradient}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}>
          
          {/* Profile Section */}
          <Animated.View 
            entering={FadeInUp.delay(200)}
            style={styles.profileSection}>
            
            {/* {loading ? (
              <MiniLoader />
            ) : ( */}
              <>
                <View style={styles.avatarContainer}>
                  {currentUserData?.photo ? (
                    <AvatarComponent
                      imageSource={{ uri: currentUserData?.photo }}
                      size={responsiveWidth(28)}
                      borderColor="#ffffff"
                      borderWidth={4}
                    />
                  ) : (
                    <AvatarComponent
                      name={currentUserData?.name}
                      size={responsiveWidth(28)}
                      borderWidth={4}
                      backgroundColor={Colors.primary}
                      borderColor="#ffffff"
                    />
                  )}
                  
                  {/* Edit Button with improved styling */}
                  <TouchableOpacity
                    onPress={() => navigate('EditProfile', {currentUser: currentUserData})}
                    style={styles.editButton}
                    activeOpacity={0.8}>
                    <EditIcon name="pen" size={14} color="#ffffff" />
                  </TouchableOpacity>
                </View>

                <View style={styles.userInfo}>
                  <CustomText style={styles.userName}>
                    {currentUserData?.name || 'User Name'}
                  </CustomText>
                  
                  {currentUserData?.phone && (
                    <CustomText style={styles.userPhone}>
                      {currentUserData.phone}
                    </CustomText>
                  )}
                  
                  {/* <View style={styles.statusBadge}>
                    <View style={styles.onlineIndicator} />
                    <CustomText style={styles.statusText}>Active</CustomText>
                  </View> */}
                </View>
              </>
            {/* )} */}
          </Animated.View>

          {/* Dark Mode Toggle */}
          {/* <Animated.View 
            entering={SlideInRight.delay(400)}
            style={styles.darkModeContainer}>
            <View style={styles.darkModeContent}>
              <View style={styles.darkModeLeft}>
                <View style={styles.darkModeIconContainer}>
                  <MaterialIcons 
                    name={isDarkMode ? "dark-mode" : "light-mode"} 
                    size={20} 
                    color={Colors.primary} 
                  />
                </View>
                <CustomText style={styles.darkModeText}>
                  {t('navigation.darkMode')}
                </CustomText>
              </View>
              <CustomSwitch 
                active={isDarkMode} 
                onPress={onSwitch} 
                activeColor={Colors.primary} 
                inActiveColor={'#cbd5e1'} 
              />
            </View>
          </Animated.View> */}
        </LinearGradient>

        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          {menuSections.map((section, sectionIndex) => (
            <Animated.View
              key={section.title}
              entering={FadeInUp.delay(600 + sectionIndex * 100)}
              style={[styles.menuSection, {
                backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                borderColor: isDarkMode ? '#334155' : '#e2e8f0'
              }]}>
              
              <CustomText style={[styles.sectionTitle, {
                color: isDarkMode ? '#94a3b8' : '#64748b'
              }]}>
                {section.title}
              </CustomText>

              {section.items.map((item, itemIndex) => (
                <AccountItems
                  key={`${section.title}-${itemIndex}`}
                  {...item}
                  isDarkMode={isDarkMode}
                  theme={theme}
                  delay={700 + sectionIndex * 100 + itemIndex * 50}
                />
              ))}
            </Animated.View>
          ))}

          {/* Logout Section */}
          <Animated.View
            entering={FadeInUp.delay(1200)}
            style={[styles.logoutSection, {
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              // borderColor: C
            }]}>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={Logout}
              activeOpacity={0.7}>
              <View style={styles.logoutContent}>
                <View style={[styles.iconContainer, { backgroundColor: `${Colors.primary}15` }]}>
                  <Image 
                    source={ICON.logout} 
                    style={[styles.logoutIcon, { tintColor: '#ef4444' }]} 
                  />
                </View>
                <CustomText style={[styles.logoutText, { color: theme.headingText }]}>
                  {t('navigation.logout')}
                </CustomText>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={theme.headingText} />
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Footer */}
        <View style={styles.footerContainer}>
          <Footer />
        </View>
      </Animated.ScrollView>

      <LanguageSwitcher ref={languageSheetRef} />

      {/* Beautiful Logout Modal */}
      <LogoutModal
        visible={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
        isDarkMode={isDarkMode}
      />
    </View>
  );
});



export default Account;
// Modern Account Item Component





