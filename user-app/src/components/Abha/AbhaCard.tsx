import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {responsiveWidth, responsiveHeight} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigation } from 'navigation';

type RootStackParamList = {
  CreateABHAFlow: undefined;
  VerifyABHA: undefined;
};

const AbhaScreen = () => {
  const navigation = useNavigation<StackNavigation>();
  
  const handleCreateABHA = () => {
    navigation.navigate("ABHACreationScreen");
  };

  const handleVerifyABHA = () => {
    navigation.navigate('VerifyABHA');
  };

  return (
    <View style={styles.container}>
      {/* Enhanced ABHA Card */}
      <View style={styles.cardWrapper}>
        <LinearGradient
          colors={['#4F46E5', '#7C3AED', '#EC4899']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.card}>
          
          {/* Background Pattern */}
          <View style={styles.backgroundPattern}>
            <View style={[styles.circle, styles.circle1]} />
            <View style={[styles.circle, styles.circle2]} />
            <View style={[styles.circle, styles.circle3]} />
          </View>

          <View style={styles.cardContent}>
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={['#FFFFFF', '#F0F9FF']}
                  style={styles.logoCircle}>
                  <Icon name="health-and-safety" size={28} color="#4F46E5" />
                </LinearGradient>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.title}>Smart ABHA ID</Text>
                <Text style={styles.subtitle}>
                  Your Digital Health Identity
                </Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.description}>
              Create and verify your ABHA health ID to access digital healthcare services across India
            </Text>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[styles.actionBtn, styles.createBtn]} 
                onPress={handleCreateABHA}
                activeOpacity={0.8}>
                <LinearGradient
                  colors={['#FFFFFF', '#F8FAFC']}
                  style={styles.btnGradient}>
                  <Icon name="add-circle-outline" size={20} color="#4F46E5" />
                  <Text style={styles.createBtnText}>Create ABHA</Text>
                </LinearGradient>
              </TouchableOpacity>
{/* 
              <TouchableOpacity 
                style={[styles.actionBtn, styles.verifyBtn]} 
                onPress={handleVerifyABHA}
                activeOpacity={0.8}>
                <View style={styles.verifyBtnContent}>
                  <Icon name="verified-user" size={20} color="#FFFFFF" />
                  <Text style={styles.verifyBtnText}>Verify ABHA</Text>
                </View>
              </TouchableOpacity> */}
            </View>

            {/* Features Row */}
            <View style={styles.featuresRow}>
              <View style={styles.feature}>
                <Icon name="security" size={16} color="#E0E7FF" />
                <Text style={styles.featureText}>Secure</Text>
              </View>
              <View style={styles.feature}>
                <Icon name="flash-on" size={16} color="#E0E7FF" />
                <Text style={styles.featureText}>Instant</Text>
              </View>
              <View style={styles.feature}>
                <Icon name="verified" size={16} color="#E0E7FF" />
                <Text style={styles.featureText}>Verified</Text>
              </View>
            </View>
          </View>

          {/* Right Side Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.plusIcon1}>
             <Icon name="medical-services" size={20} color="#FFFFFF" />
            </View>
          </View>
        </LinearGradient>

        {/* Card Shadow/Glow Effect */}
        <LinearGradient
          colors={['rgba(79, 70, 229, 0.3)', 'rgba(236, 72, 153, 0.3)']}
          style={styles.cardGlow}
        />
      </View>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <Icon name="info" size={18} color="#4F46E5" />
        <Text style={styles.infoBannerText}>
          ABHA is a government initiative for digital health records
        </Text>
      </View>
    </View>
  );
};

export default AbhaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  cardWrapper: {
    position: 'relative',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 20,
    width: responsiveWidth(92),
    minHeight: responsiveHeight(20),
    padding: 20,
    alignSelf: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  cardGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 22,
    zIndex: -1,
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  circle: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 50,
  },
  circle1: {
    width: 80,
    height: 80,
    top: -20,
    right: -20,
  },
  circle2: {
    width: 60,
    height: 60,
    bottom: -10,
    left: -10,
  },
  circle3: {
    width: 40,
    height: 40,
    top: 30,
    left: 20,
  },
  cardContent: {
    flex: 1,
    zIndex: 2,
  },
  headerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoContainer: {
    marginRight: 12,
  },
  logoCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: '#E0E7FF',
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: '#E0E7FF',
    lineHeight: 20,
    marginBottom: 20,
    opacity: 0.9,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  btnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  createBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  createBtnText: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  verifyBtn: {
    // backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  verifyBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  verifyBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 12,
    color: '#E0E7FF',
    marginLeft: 4,
    fontWeight: '500',
  },
  illustrationContainer: {
    position: 'absolute',
    right: 15,
    top: 15,
    bottom: 15,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  medicalIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  plusIcon1: {
    position: 'absolute',
    top: 0,
    right:0,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 50,
    width:30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon2: {
    position: 'absolute',
    bottom: 15,
    left: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    position: 'absolute',
    bottom: 5,
    right: 10,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4F46E5',
  },
  infoBannerText: {
    flex: 1,
    fontSize: 14,
    color: '#1E40AF',
    marginLeft: 10,
    fontWeight: '500',
  },
});