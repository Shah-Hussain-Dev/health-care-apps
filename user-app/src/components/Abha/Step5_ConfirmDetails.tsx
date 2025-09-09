import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Modal from 'react-native-modal';
import {IMAGE} from 'images/Image';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenWidth,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import {getAbhaCardPreview, getUserDetails} from 'services/abha/abhaService';
import RNFS from 'react-native-fs';
import { showNotification } from 'utils/toastNotification/notifications';
const {width, height} = Dimensions.get('window');

// User Profile Screen Component
const UserProfileScreen = ({formData, onBackToHome}) => {
  const {theme} = useTheme();
  const profileStyles = createProfileStyles(theme);
  const navigation = useNavigation();


  const ProfileInfoCard = ({
    icon,
    title,
    value,
    iconColor = Colors.primary,
  }) => (
    <View style={profileStyles.infoCard}>
      <View
        style={[
          profileStyles.iconWrapper,
          {backgroundColor: `${iconColor}15`},
        ]}>
        <Icon name={icon} size={20} color={iconColor} />
      </View>
      <View style={profileStyles.infoContent}>
        <Text style={profileStyles.infoTitle}>{title}</Text>
        <Text style={profileStyles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={profileStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View style={profileStyles.header}>
          <View style={profileStyles.placeholder} />
        </View>

        {/* Profile Header Card */}
        <View style={profileStyles.profileHeader}>
          <LinearGradient
            colors={[Colors.primary, Colors.BlueCrayola]}
            style={profileStyles.profileCard}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}>
              
            <View style={profileStyles.verificationBadge}>
              <Icon name="verified" size={16} color="#fff" />
              <Text style={profileStyles.badgeText}>Verified User Details</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Personal Information Section */}
        <View style={profileStyles.section}>
          <Text style={profileStyles.sectionTitle}>Personal Information</Text>


          <ProfileInfoCard
            icon="person-outline"
            title="Full Name"
            value={formData.name || 'Not available'}
            iconColor={Colors.primary}
          />

          <ProfileInfoCard
            icon="wc"
            title="Gender"
            value={formData.gender === 'M' ? 'Male' : formData.gender === 'F' ? 'Female' : 'Not available'}
            iconColor={Colors.primary}
          />

          <ProfileInfoCard
            icon="cake"
            title="Date of Birth"
            value={formData.dayOfBirth + '-' + formData.monthOfBirth + '-' + formData.yearOfBirth || 'Not available'}
            iconColor={Colors.primary}
          />

          <ProfileInfoCard
            icon="phone"
            title="Mobile Number"
            value={formData.mobile || 'Not available'}
            iconColor={Colors.primary}
          />

          {/* <ProfileInfoCard
            icon="email"
            title="Email Address"
            value={formData.personalDetails?.email || 'Not available'}
            iconColor={Colors.primary}
          /> */}
        </View>

        {/* Address Information */}
        <View style={profileStyles.section}>
          <Text style={profileStyles.sectionTitle}>Address Information</Text>

          <ProfileInfoCard
            icon="location-on"
            title="Full Address"
            value={formData.address || 'Not available'}
            iconColor={Colors.primary}
          />
        </View>

        {/* ABHA Information Section */}
        <View style={profileStyles.section}>
          <Text style={profileStyles.sectionTitle}>ABHA Information</Text>

          <ProfileInfoCard
            icon="credit-card"
            title="ABHA Number"
            value={formData.ABHANumber || 'Not available'}
            iconColor={Colors.primary}
          />

          <ProfileInfoCard
            icon="alternate-email"
            title="ABHA Address"
            value={formData.preferredAbhaAddress || 'Not available'}
            iconColor={Colors.primary}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Main Step5 Component
const Step5_ConfirmDetails = ({formData, navigation}) => {
  const [isPreviewVisible, setPreviewVisible] = useState(false);
  const [showProfileScreen, setShowProfileScreen] = useState(false);
  const [cardBase64, setCardBase64] = useState<string | null>(null);
  const {theme, isDarkMode} = useTheme();
  const styles = createStyles(theme);
  const [loading, setLoading] = useState(false);
  const [loadingCard, setLoadingCard] = useState(false);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
    const [userDetails, setUserDetails] = useState<any | null>(null);
  const {abhaAddress, abhaNumber, profileToken} = useSelector(
    (state: RootState) => state.abha,
  );
  console.log('abhaAddress------', abhaAddress, 'abhaNumber:', abhaNumber);
  const InfoRow = ({label, value}: {label: string; value: string}) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

 const handleDownloadCard = async () => {
  if (!cardBase64) {
    showNotification('error', "Download Failed", "No ABHA card available to download.");
    return;
  }

  try {
    // 🔹 Check and ask permission on Android
    if (Platform.OS === 'android') {
      if (Platform.Version >= 33) {
        // Android 13+ permissions
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        ]);

        if (
          granted['android.permission.READ_MEDIA_IMAGES'] !==
          PermissionsAndroid.RESULTS.GRANTED
        ) {
          showNotification('error', "Permission Denied", "Media permission is required to save the ABHA card.");
          return;
        }
      } else {
        // Android 12 and below
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: "Storage Permission Required",
            message: "This app needs access to your storage to download the ABHA card",
            buttonPositive: "OK",
          }
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          showNotification('error', "Permission Denied", "Storage permission is required to save the ABHA card.");
          return;
        }
      }
    }

    // 🔹 Save file in downloads directory
    const filePath = `${RNFS.DownloadDirectoryPath}/abha_card_${Date.now()}.png`;
    await RNFS.writeFile(filePath, cardBase64, 'base64');

    // ✅ Confirm file exists before showing success
    const exists = await RNFS.exists(filePath);
    if (exists) {
      // showNotification('success', "Success", `ABHA Card saved at:\n${filePath}`);
      Alert.alert("Download Complete", `ABHA Card has been downloaded to:\n${filePath}`);
      setCardUrl(filePath);
    } else {
      showNotification('error', "Error", "Something went wrong. File not found after saving.");
    }
  } catch (error) {
    console.error("Download error:", error);
    showNotification('error', "Error", "Failed to download ABHA card.");
  }
};


  const handlePreview = async () => {
    setPreviewVisible(true);
    setLoadingCard(true);
    setCardBase64(null);

    try {
      const resp = await getAbhaCardPreview(profileToken!);
      console.log('card preview response:', resp);

      if (resp?.message === 'Success') {
        setCardBase64(resp.data); // base64 from API
      }
    } catch (e) {
      console.error('Failed to load ABHA card:', e);
    } finally {
      setLoadingCard(false);
    }
  };

 
const handleShowProfile = async () => {
  setLoading(true);
  try {
    const resp = await getUserDetails(profileToken!, "LKO001");
    console.log("User Details Response:", resp);
  
    if (resp?.status) {
      setUserDetails(resp.data.abha_data);
      setPreviewVisible(false);
      setShowProfileScreen(true);
    } else {
      showNotification("error", "Error", "No details found.");
    }
  } catch (e) {
    console.error("Failed to load user details:", e);
    showNotification("error", "Error", "Failed to fetch user details.");
  } finally {
    setLoading(false);
  }
};

  const handleBackToHome = () => {
    setShowProfileScreen(false);
    navigation.navigate('Home');
  };

  // // Show Profile Screen
  // if (showProfileScreen) {
  //   return (
  //     <UserProfileScreen formData={formData} onBackToHome={handleBackToHome} />
  //   );
  // }





  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
     
      {
        showProfileScreen ? (
          <UserProfileScreen formData={userDetails} onBackToHome={handleBackToHome} />
        ) : (   <View>
           <View style={styles.headerSection}>
        <View style={styles.iconContainer}>
          <Icon name="check-circle" size={40} color="#059669" />
        </View>
        <Text style={styles.title}>ABHA Created</Text>
        <Text style={styles.subtitle}>
          Your ABHA details are ready. Please check below.
        </Text>
      </View>
    {/* ABHA Details Card */}
      <View style={styles.abhaDetailsCard}>
        <Text style={styles.cardTitle}>ABHA Information</Text>

        <InfoRow label="ABHA Number" value={abhaNumber || 'Not available'} />
        <InfoRow label="ABHA Address" value={abhaAddress || 'Not available'} />

        <View style={styles.successBox}>
          <Icon name="verified-user" size={20} color="#059669" />
          <Text style={styles.successText}>
            Your ABHA ID is successfully generated and linked to your mobile.
          </Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePreview}
        style={{width: '100%'}}>
        <LinearGradient
          colors={[Colors.primary, Colors.BlueCrayola]}
          style={styles.previewBtn}>
          <Icon name="credit-card" size={22} color="#fff" />
          <Text style={styles.previewBtnText}>Preview ABHA Card</Text>
        </LinearGradient>
      </TouchableOpacity>
      </View>)
      }
   

  

      {/* Bottom Sheet Modal */}
      <Modal
        isVisible={isPreviewVisible}
        onBackdropPress={() => setPreviewVisible(false)}
        style={styles.modal}>
        <View style={styles.bottomSheet}>
          <Text style={styles.modalTitle}>
            Your ABHA Card Preview
          </Text>
          {/* ABHA Card Image from API */}

          {loadingCard ? (
            <ActivityIndicator size="large" style={{marginVertical: 20}} />
          ) : cardBase64 ? (
            <Image
              source={{uri: `data:image/png;base64,${cardBase64}`}}
              style={styles.cardImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={{marginVertical: 12}}>Unable to load card.</Text>
          )}

          {/* Action Buttons */}
          <View style={styles.buttonRow}>
            {/* Show Profile Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleShowProfile}
              style={{flex: 1, marginRight: 10}}>
              <LinearGradient
                colors={[Colors.primary, Colors.BlueCrayola]}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Show Profile</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Download Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleDownloadCard}
              style={{flex: 1, marginLeft: 10}}>
              <LinearGradient
                colors={['#059669', '#34D399']}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Download</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const createStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
    headerSection: {
      alignItems: 'center',
      marginBottom: 30,
    },
    iconContainer: {
      width: 50,
      height: 50,
      borderRadius: 40,
      backgroundColor: '#F0FDF4',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    title: {
      fontSize: responsiveFontSize(2),
      fontWeight: '700',
      color: '#059669',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: theme.headingText,
      textAlign: 'center',
      lineHeight: 22,
    },
    abhaDetailsCard: {
      backgroundColor: theme.glassBackground,
      borderRadius: 12,
      padding: 20,
      marginBottom: 20,
    },
    cardTitle: {
      fontSize: responsiveFontSize(2.2),
      fontWeight: '600',
      color: Colors.primary,
      marginBottom: 16,
      textAlign: 'center',
    },
    infoRow: {
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#E0E0E0',
    },
    infoLabel: {
      fontSize: 14,
      color: theme.headingText,
      flex: 1,
    },
    infoValue: {
      fontSize: 14,
      color: theme.subText,
      fontWeight: '600',
      flex: 1,
      textAlign: 'left',
    },
    successBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F0FDF4',
      padding: 12,
      borderRadius: 8,
      marginTop: 16,
      borderLeftWidth: 4,
      borderLeftColor: '#059669',
    },
    successText: {
      flex: 1,
      fontSize: 14,
      color: '#059669',
      marginLeft: 8,
    },
    previewBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      borderRadius: 8,
      marginTop: 14,
    },
    previewBtnText: {
      color: 'white',
      fontSize: responsiveFontSize(2),
      fontWeight: '700',
      marginLeft: 8,
    },
    // Modal
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    bottomSheet: {
      backgroundColor: theme.background,
      height: height * 0.8, // bigger bottom sheet
      padding: 20,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      alignItems: 'center',
    },
    modalTitle: {
      fontSize: responsiveFontSize(2.4),
      fontWeight: '700',
      marginBottom: 16,
      color: '#fff',
      textAlign: 'center',
    },
    cardImage: {
      width: responsiveScreenWidth(200), // wider
      height: responsiveHeight(50), // taller
      borderRadius: 12,
      marginBottom: 20,
      resizeMode: 'cover',
    },
    homeBtn: {
      backgroundColor: '#059669',
      paddingVertical: 12,
      paddingHorizontal: 40,
      borderRadius: 50,
    },
    homeBtnText: {
      color: '#fff',
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      textAlign: 'center',
    },

    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginTop: 10,
    },
    actionBtn: {
      paddingVertical: 14,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },

    actionBtnText: {
      color: '#fff',
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
    },
  });

const createProfileStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
      borderRadius: 12,
      marginTop: 5,
      backgroundColor: theme.glassBackground,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 10,
      paddingBottom: 20,
    },

    headerTitle: {
      fontSize: responsiveFontSize(1.8),
      fontWeight: '500',
      color: theme.headingText,
    },
    placeholder: {
      width: 40,
    },
    profileHeader: {
      paddingHorizontal: 10,
      marginBottom: 30,
    },
    profileCard: {
      padding: 10,
      borderRadius: 12,
      alignItems: 'center',
    },
    // avatarContainer: {
    //   width: 80,
    //   height: 80,
    //   borderRadius: 40,
    //   backgroundColor: 'rgba(255,255,255,0.2)',
    //   justifyContent: 'center',
    //   alignItems: 'center',
    //   marginBottom: 15,
    //   borderWidth: 3,
    //   borderColor: 'rgba(255,255,255,0.3)',
    // },
    // userName: {
    //   fontSize: responsiveFontSize(2.8),
    //   fontWeight: '700',
    //   color: '#fff',
    //   marginBottom: 5,
    // },
    userSubtitle: {
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      color: 'rgba(255,255,255,0.9)',
      marginBottom: 12,
    },
    verificationBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    badgeText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 4,
    },
    section: {
      marginBottom: 20,
      paddingHorizontal: 10,
    },
    sectionTitle: {
      fontSize: responsiveFontSize(2.2),
      fontWeight: '700',
      color: theme.headingText,
      marginBottom: 15,
      paddingLeft: 5,
    },
    infoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.glassBackground,
      borderRadius: 14,
      padding: responsiveFontSize(1),
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
    },
    iconWrapper: {
      width: 40,
      height: 40,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 15,
    },
    infoContent: {
      flex: 1,
    },
    infoTitle: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 4,
      fontWeight: '500',
    },
    infoValue: {
      fontSize: 14,
      color: theme.headingText,
      fontWeight: '600',
    },
    actionSection: {
      paddingHorizontal: 20,
      paddingBottom: 30,
    },
    primaryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 16,
      borderRadius: 15,
      shadowColor: Colors.primary,
      shadowOffset: {width: 0, height: 6},
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
    },
    primaryButtonText: {
      color: '#fff',
      fontSize: responsiveFontSize(2.1),
      fontWeight: '700',
      marginLeft: 8,
    },
    secondaryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 14,
      borderRadius: 15,
      backgroundColor: '#fff',
      borderWidth: 2,
      borderColor: Colors.primary,
    },
    secondaryButtonText: {
      color: Colors.primary,
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
      marginLeft: 8,
    },
    avatar: {
  width: 50,
  height: 50,
  borderRadius: 50,
  borderWidth: 3,
  borderColor: '#fff',
  marginBottom: 12,
},
avatarPlaceholder: {
  width: 50,
  height: 50,
  borderRadius: 50,
  backgroundColor: 'rgba(255,255,255,0.2)',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 12,
},
userName: {
  fontSize: responsiveFontSize(2.6),
  fontWeight: '700',
  color: '#fff',
  marginBottom: 4,
},

  });

export default Step5_ConfirmDetails;
