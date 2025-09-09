import { useNavigation } from '@react-navigation/native';
import { Colors } from 'configs';
import React, {
    memo
} from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  ImageSourcePropType
} from 'react-native';
import {
    responsiveFontSize,
    responsiveHeight,
    responsiveWidth
} from 'react-native-responsive-dimensions';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import { CustomText } from 'components/Text/CustomText';
import Animated, {
    FadeInUp
} from 'react-native-reanimated';
import { StackNavigation } from 'navigation';

type Props = {
  icon: ImageSourcePropType;
  name: string;
  onPress?: () => void;
  route?: string;
  params?: any;
  color: string;
  isDarkMode: boolean;
  theme?: any;
  delay: number;
}

const AccountItems: React.FC<Props> = memo(({
  icon,
  name,
  onPress,
  route,
  params,
  color,
  isDarkMode,
  theme,
  delay
}) => {
  const {navigate} =  useNavigation<StackNavigation>()

  const handlePress = () => {
    if (route) {
      if (params) {
        navigate(route, {name: params});
      } else {
        navigate(route);
      }
    }
    onPress && onPress();
  };

  return (
    <Animated.View entering={FadeInUp.delay(delay)}>
      <TouchableOpacity
        style={styles.modernMenuItem}
        onPress={handlePress}
        activeOpacity={0.7}>
        <View style={styles.menuItemContent}>
          <View style={[styles.iconContainer, { backgroundColor: `${Colors.primary}15` }]}>
            <Image 
              source={icon} 
              style={[styles.menuIcon, { tintColor: "#d9ebf3"}]}
            />
          </View>
          <CustomText style={[styles.menuItemText, {
            color: isDarkMode ? '#f1f5f9' : '#1e293b'
          }]}>
            {name}
          </CustomText>
        </View>
        <MaterialIcons
          name="chevron-right" 
          size={24} 
          color={theme.headingText} 
        />
      </TouchableOpacity>
    </Animated.View>
  );
});

export default AccountItems
const styles = StyleSheet.create({
         
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: responsiveHeight(12),
  },
  headerGradient: {
    paddingTop: responsiveHeight(6),
    paddingBottom: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(6),
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: responsiveHeight(3),
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: responsiveHeight(2),
  },
  editButton: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: Colors.primary,
    borderWidth: 3,
    borderColor: '#ffffff',
    height: responsiveWidth(10),
    width: responsiveWidth(10),
    borderRadius: responsiveWidth(5),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  userPhone: {
    fontSize: responsiveFontSize(1.6),
    color: '#e2e8f0',
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
    marginRight: 6,
  },
  statusText: {
    fontSize: responsiveFontSize(1.4),
    color: '#22c55e',
    fontWeight: '600',
  },
  darkModeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  darkModeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  darkModeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  darkModeIconContainer: {
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(5),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  darkModeText: {
    fontSize: responsiveFontSize(1.8),
    color: '#ffffff',
    fontWeight: '500',
  },
  menuContainer: {
    paddingHorizontal: responsiveWidth(6),
    paddingTop: responsiveHeight(2),
  },
  menuSection: {
    borderRadius: 20,
    marginBottom: responsiveHeight(2),
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 20,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  modernMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(148, 163, 184, 0.1)',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    borderRadius: responsiveWidth(6),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuIcon: {
    width: responsiveWidth(7),
    height: responsiveWidth(7),
  },
  menuItemText: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: '500',
    flex: 1,
  },
  logoutSection: {
    borderRadius: 20,
    borderWidth: 2,
    overflow: 'hidden',
    marginBottom: responsiveHeight(2),
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoutIcon: {
    width: responsiveWidth(6),
    height: responsiveWidth(6),
  },
  logoutText: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
    color: '#ef4444',
    flex: 1,
  },
  footerContainer: {
    marginTop: responsiveHeight(2),
  },
  
  // Logout Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(8),
  },
  modalContainer: {
    width: '100%',
    maxWidth: responsiveWidth(85),
    borderRadius: 24,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 25,
    overflow: 'hidden',
  },
  modalIconContainer: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 16,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  modalContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: responsiveFontSize(1.6),
    textAlign: 'center',
    lineHeight: 24,
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: responsiveFontSize(1.7),
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  confirmButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: responsiveFontSize(1.7),
    fontWeight: 'bold',
  },
});