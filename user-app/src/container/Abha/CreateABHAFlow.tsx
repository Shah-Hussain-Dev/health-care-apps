import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  StatusBar,
  BackHandler,
} from 'react-native';
import StepIndicator from 'react-native-step-indicator';
import Step1_LoginMethod from 'components/Abha/Step1_LoginMethod';
import Step2_MobileVerification from 'components/Abha/Step2_MobileVerification';
import Step3_PersonalDetails from 'components/Abha/Step3_PersonalDetails';
import Step4_ABHADetails from 'components/Abha/Step4_ABHADetails';
import Step5_ConfirmDetails from 'components/Abha/Step5_ConfirmDetails';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getToastConfig } from 'utils/toastNotification/notifications';
import Toast from 'react-native-toast-message';

const {width, height} = Dimensions.get('window');

const CreateABHAFlow = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const styles = createStyles(theme);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    loginMethod: '',
    mobile: '',
    personalDetails: {},
    abhaDetails: {},
  });
  const toastConfig = getToastConfig();
  const steps = ['Aadhaar', 'Verify', 'Number', 'Address', 'Confirm'];

  const stepTitles = [
    'Aadhaar Number',
    'Aadhaar Verification',
    'Mobile Linked & Get ABHA Number',
    'ABHA Address',
    'Confirm Details',
  ];
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true, // returning true disables default back action
    );
    return () => backHandler.remove();
  }, []);

  const stepIndicatorStyles = {
    stepIndicatorSize: width > 400 ? 35 : 30,
    currentStepIndicatorSize: width > 400 ? 42 : 36,
    separatorStrokeWidth: 3,
    currentStepStrokeWidth: 4,
    stepStrokeCurrentColor: isDarkMode ? '#007BFF' : '#007BFF',
    stepStrokeWidth: 3,
    stepStrokeFinishedColor: '#10B981',
    stepStrokeUnFinishedColor: theme.glassBackground,
    separatorFinishedColor: '#10B981',
    separatorUnFinishedColor: theme.glassBackground,
    stepIndicatorFinishedColor: '#10B981',
    stepIndicatorUnFinishedColor: isDarkMode ? '#374151' : '#F3F4F6',
    stepIndicatorCurrentColor: isDarkMode ? '#007BFF' : '#007BFF',
    stepIndicatorLabelCurrentColor: '#FFFFFF',
    stepIndicatorLabelFinishedColor: '#FFFFFF',
    stepIndicatorLabelUnFinishedColor: theme.headingText,
    labelColor: isDarkMode ? '#D1D5DB' : '#4B5563',
    labelSize: width > 400 ? 12 : 11,
    currentStepLabelColor: isDarkMode ? '#007BFF' : '#007BFF',
    labelAlign: 'center',
    labelFontFamily: 'Inter-Medium',
  };

  const handleNext = data => {
    setFormData(prev => ({...prev, ...data}));
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    const StepComponent = () => {
      switch (currentStep) {
        case 0:
          return <Step1_LoginMethod onNext={handleNext} onBack={handleBack} />;
        case 1:
          return (
            <Step2_MobileVerification onNext={handleNext} onBack={handleBack} />
          );
        case 2:
          return (
            <Step3_PersonalDetails onNext={handleNext} onBack={handleBack} />
          );
        case 3:
          return <Step4_ABHADetails onNext={handleNext} onBack={handleBack} />;
        case 4:
          return (
            <Step5_ConfirmDetails
              formData={formData}
              navigation={navigation}
              onBack={handleBack}
            />
          );
        default:
          return null;
      }
    };

    return (
      <View style={styles.stepWrapper}>
        {/* Step Title */}
        <View style={styles.stepHeader}>
          <Text style={[styles.stepTitle, {color: theme.headingText}]}>
            {stepTitles[currentStep]}
          </Text>
          {/* <Text style={[styles.stepSubtitle, {color: theme.secondaryText}]}>
            Step {currentStep + 1} of {steps.length}
          </Text> */}
        </View>

        {/* Step Content */}
        <View style={styles.stepContent}>
          <StepComponent />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.background}]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={styles.backgroundImage}
        blurRadius={12}>
        {/* Enhanced Header */}
        <View
          style={[
            styles.header,
            {
              borderBottomColor: isDarkMode
                ? 'rgba(75, 85, 99, 0.3)'
                : 'rgba(229, 231, 235, 0.5)',
            },
          ]}>
          <View style={styles.headerContent}>
            <TouchableOpacity
              style={[
                styles.headerBackButton,
                {
                  backgroundColor: isDarkMode
                    ? 'rgba(55, 65, 81, 0.8)'
                    : 'rgba(255, 255, 255, 0.9)',
                },
              ]}
              onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={22} color={theme.headingText} />
            </TouchableOpacity>

            <View style={styles.headerTitleContainer}>
              <Text style={[styles.headerTitle, {color: theme.headingText}]}>
                ABHA Registration
              </Text>
              <Text
                style={[styles.headerSubtitle, {color: theme.secondaryText}]}>
                Create your health ID
              </Text>
            </View>
          </View>
        </View>

        {/* Enhanced Step Indicator */}
        <View
          style={[
            styles.stepIndicatorContainer,
            {
              backgroundColor: theme.glassBackground,
              borderColor: theme.borderTransparent,
              borderWidth: 1,
            },
          ]}>
          <StepIndicator
            customStyles={stepIndicatorStyles}
            currentPosition={currentStep}
            labels={steps}
            stepCount={steps.length}
            direction="horizontal"
          />

          {/* Progress Bar */}
          <View
            style={[
              styles.progressBarContainer,
              {backgroundColor: theme.glassBackground},
            ]}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                  backgroundColor:
                    currentStep === steps.length - 1
                      ? '#10B981'
                      : isDarkMode
                      ? '#007BFF'
                      : '#007BFF',
                },
              ]}
            />
          </View>
        </View>

        {/* Step Content */}
        <ScrollView
          style={styles.contentScrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {renderStepContent()}
        </ScrollView>

        {/* Bottom Navigation */}
        {currentStep > 0 && currentStep < steps.length && (
          <View
            style={[
              styles.bottomNavigation,
              {
                backgroundColor: isDarkMode
                  ? 'rgba(31, 41, 55, 0.95)'
                  : 'rgba(255, 255, 255, 0.95)',
              },
            ]}>
            <View style={styles.stepInfo}>
              <Text style={[styles.stepCounter, {color: theme.secondaryText}]}>
                {currentStep + 1}/{steps.length}
              </Text>
            </View>

            {/* 👇 Show Back button only if NOT on last step */}
            {currentStep !== steps.length - 1 && (
              <TouchableOpacity
                style={[
                  styles.bottomBackButton,
                  {borderColor: isDarkMode ? '#3B82F6' : '#1D4ED8'},
                ]}
                onPress={handleBack}>
                <Ionicons
                  name="chevron-back"
                  size={20}
                  color={isDarkMode ? '#3B82F6' : '#1D4ED8'}
                />
              </TouchableOpacity>
            )}

            {/* ✅ Show Finish button only on last step */}
            {currentStep === steps.length - 1 && (
              <TouchableOpacity
                style={styles.finishButton}
                onPress={() => navigation.navigate('Home')}>
                <Text style={styles.finishButtonText}>Finish</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ImageBackground>
         <Toast config={toastConfig} position="top"  />
    </SafeAreaView>
  );
};

const createStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    backgroundImage: {
      flex: 1,
    },
    header: {
      paddingTop: StatusBar.currentHeight || 0,
      paddingHorizontal: 16,
      paddingBottom: 16,
      borderBottomWidth: 1,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    headerBackButton: {
      width: 40,
      height: 40,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    headerTitleContainer: {
      marginLeft: 16,
      flex: 1,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '700',
      fontFamily: 'Inter-Bold',
    },
    headerSubtitle: {
      fontSize: 14,
      marginTop: 2,
      fontFamily: 'Inter-Regular',
    },
    stepIndicatorContainer: {
      marginHorizontal: 12,
      marginVertical: 16,
      paddingVertical: 20,
      paddingHorizontal: 16,
      borderRadius: 16,
    },
    progressBarContainer: {
      height: 4,
      borderRadius: 2,
      marginTop: 16,
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      borderRadius: 2,
      transition: 'width 0.3s ease',
    },
    contentScrollView: {
      flex: 1,
      marginHorizontal: 12,
    },
    scrollContent: {
      paddingBottom: 100,
    },
    stepWrapper: {
      flex: 1,
    },
    stepHeader: {
      backgroundColor: theme.glassBackground,
      padding: 10,
      borderRadius: 16,
      marginBottom: 5,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      // elevation: 5,
    },
    stepTitle: {
      fontSize: 15,
      fontWeight: '700',
      textAlign: 'center',
      fontFamily: 'Inter-Bold',
    },
    stepSubtitle: {
      fontSize: 12,
      textAlign: 'center',
      marginTop: 4,
      fontFamily: 'Inter-Medium',
    },
    stepContent: {
      flex: 1,
    },
    bottomNavigation: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 10,
      paddingBottom: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    bottomBackButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 5,
      paddingHorizontal: 20,
      borderRadius: 50,
      borderWidth: 1,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 3,
    },
    bottomBackText: {
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 8,
      fontFamily: 'Inter-SemiBold',
    },
    stepInfo: {
      alignItems: 'center',
    },
    stepCounter: {
      fontSize: 14,
      fontWeight: '500',
      fontFamily: 'Inter-Medium',
    },
    finishButton: {
      // backgroundColor: '#10B981',
      borderWidth: 1,
      borderColor: '#10B981',
      paddingVertical: 5,
      paddingHorizontal: 20,
      borderRadius: 30,
      marginLeft: 10,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.2,
      shadowRadius: 3.84,
      elevation: 5,
    },
    finishButtonText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
      fontFamily: 'Inter-SemiBold',
    },
  });

export default CreateABHAFlow;
