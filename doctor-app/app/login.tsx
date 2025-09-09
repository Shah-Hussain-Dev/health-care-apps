import { apiCall } from "@/api/services/api";
import { IMAGES } from "@/assets";
import { login } from "@/store/authSlice";
import { COLORS } from "@/styles/styles";
import { saveToken, saveUser } from "@/utils/storage";
import { isTablet } from "@/utils/utils";
import CheckBox from "@react-native-community/checkbox";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import LottieView from "lottie-react-native";
import { Edit } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  BackHandler,
  Dimensions,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";
import OTPTextInput from 'react-native-otp-textinput';
import RNOtpVerify from "react-native-otp-verify";
import {
  responsiveFontSize,
  responsiveWidth
} from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch } from "react-redux";

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [isOtpSend, setIsOtpSend] = useState(false);
  const dispatch = useDispatch();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [hash, setHash] = useState("");
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");
  const [country, setCountry] = useState<Country>(null);
  const [openCountryCodeModal, setOpenCountryCodeModal] = useState(false);
  const [callingCode, setCallingCode] = useState("+91");
  const [agree, setAgree] = useState(false);
  const [timer, setTimer] = useState(30);
  const scrollViewRef = useRef<ScrollView>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [sendingOTP, setSendingOTP] = useState(false);
  const [dimensions, setDimensions] = useState({ width, height });
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  
  // Enhanced animation for better keyboard handling
  const translateY = useRef(new Animated.Value(0)).current;
  const cardScale = useRef(new Animated.Value(1)).current;

  // Track orientation changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  // Enhanced keyboard listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      handleKeyboardShow
    );
    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      handleKeyboardHide
    );

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      backHandler.remove();
    };
  }, []);

  // Auto-submit logic
  useEffect(() => {
    if (
      mobile.length === 10 && 
      countryCode === "IN" && 
      agree && 
      !isOtpSend &&
      !sendingOTP
    ) {
      Keyboard.dismiss();
      setTimeout(() => onSubmitMobile(), 100);
    }
  }, [mobile, agree, isOtpSend, countryCode]);

  useEffect(() => {
    if (otp.length === 6 && !sendingOTP) {
      Keyboard.dismiss();
      setTimeout(() => onSubmitVerify(), 100);
    }
  }, [otp]);

  const isLandscape = dimensions.width > dimensions.height;
  const isTabletDevice = isTablet;

  const handleKeyboardShow = (event) => {
    setIsKeyboardVisible(true);
    const kbHeight = event?.endCoordinates?.height || 0;
    setKeyboardHeight(kbHeight);
    
    // More conservative keyboard handling for portrait mode
    let translateValue = 0;
    let scaleValue = 1;

    if (isTabletDevice && isLandscape) {
      translateValue = -kbHeight * 0.25;
      scaleValue = 0.95;
    } else if (isTabletDevice) {
      // Portrait tablet - less aggressive movement
      translateValue = -kbHeight * 0.2;
      scaleValue = 0.98;
    } else if (isLandscape) {
      translateValue = -kbHeight * 0.5;
      scaleValue = 0.9;
    } else {
      // Portrait phone - much more conservative
      translateValue = -kbHeight * 0.15;
      scaleValue = 0.95;
    }

    Animated.parallel([
      Animated.spring(translateY, {
        toValue: translateValue,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: scaleValue,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      })
    ]).start();

    // Gentle scroll to focused element with delay
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ 
        y: isLandscape ? 100 : 50, 
        animated: true 
      });
    }, 200);
  };

  const handleKeyboardHide = () => {
    setIsKeyboardVisible(false);
    setKeyboardHeight(0);
    
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      })
    ]).start();
  };

  const handleBackPress = () => {
    if (isKeyboardVisible) {
      Keyboard.dismiss();
      return true;
    }
    return false;
  };

  const onSelect = (country: Country) => {
    setCountryCode(country.cca2);
    setCountry(country);
    setCallingCode(country.callingCode);
  };

  useEffect(() => {
    if (Platform.OS === "android") {
      RNOtpVerify.getHash()
        .then((hash) => setHash(hash?.[0] || ""))
        .catch(console.log);
    }
  }, []);

  useEffect(() => {
    if (isOtpSend && timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [isOtpSend, timer]);

  // Validation Functions
  const validateMobile = (mobileNumber) => {
    if (!mobileNumber || mobileNumber.trim() === "") {
      return "Please enter your mobile number";
    }
    
    if (countryCode === "IN" && mobileNumber.length !== 10) {
      return "Mobile number must be 10 digits";
    }
    
    if (countryCode !== "IN" && (mobileNumber.length < 7 || mobileNumber.length > 15)) {
      return "Please enter a valid mobile number";
    }
    
    if (!/^\d+$/.test(mobileNumber)) {
      return "Mobile number should contain only digits";
    }
    
    return null;
  };

  const validateOTP = (otpValue) => {
    if (!otpValue || otpValue.trim() === "") {
      return "Please enter the OTP";
    }
    
    if (otpValue.length !== 6) {
      return "OTP must be 6 digits";
    }
    
    if (!/^\d{6}$/.test(otpValue)) {
      return "OTP should contain only numbers";
    }
    
    return null;
  };

  const onSubmitMobile = async () => {
    const mobileError = validateMobile(mobile);
    if (mobileError) {
      Toast.show({ 
        type: "error", 
        text1: "Enter Mobile number", 
        text2: mobileError 
      });
      return;
    }

    if (!agree) {
      Toast.show({ 
        type: "error", 
        text1: "Terms Required", 
        text2: "Please accept terms to continue." 
      });
      return;
    }

    try {
      setSendingOTP(true);
      const result = await apiCall.login({ mobile: mobile });
      if (result.status) {
        setIsOtpSend(true);
        setTimer(60);
        Toast.show({ 
          type: "success", 
          text1: "OTP Sent", 
          text2: result.message 
        });
      } else {
        Toast.show({ 
          type: "error", 
          text1: "Login Failed", 
          text2: result.message 
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      Toast.show({ 
        type: "error", 
        text1: "Something went wrong", 
        text2: error?.message,
      });
    } finally {
      setSendingOTP(false);
    }
  };

  const onSubmitVerify = async () => {
    const otpError = validateOTP(otp);
    if (otpError) {
      Toast.show({ 
        type: "error", 
        text1: "Invalid OTP", 
        text2: otpError 
      });
      return;
    }

    try {
      setSendingOTP(true);
      const verifyPayload = { mobile: mobile, otp: otp };
      const result = await apiCall.verifyOtp(verifyPayload);
      
      if (result.status) {
        Toast.show({ 
          type: "success", 
          text1: "Login Successful", 
          text2: result.message 
        });
        saveToken(result?.data?.token);
        saveUser(result?.data?.profile);
        dispatch(
          login({ doctor: result?.data?.profile, token: result?.data?.token })
        );
        router.replace("/(tabs)");
      } else {
        Toast.show({ 
          type: "error", 
          text1: "Verification Failed", 
          text2: result.message 
        });
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      Toast.show({ 
        type: "error", 
        text1: "Verification Error", 
        text2: "Please try again" 
      });
    } finally {
      setSendingOTP(false);
    }
  };

  const handleMobileChange = (text: string) => {
    const sanitized = text.replace(/[^0-9]/g, "");
    const maxLength = countryCode === "IN" ? 10 : 15;
    if (sanitized.length <= maxLength) {
      setMobile(sanitized);
    }
  };

  const handleOtpChange = (text: string) => {
    const sanitized = text.replace(/[^0-9]/g, "");
    if (sanitized.length <= 6) {
      setOtp(sanitized);
    }
  };

  const handleResendOTP = () => {
    setTimer(30);
    setOtp("");
    onSubmitMobile();
  };

  // Dynamic styles based on orientation and device
  const dynamicStyles = getDynamicStyles(isLandscape, isTabletDevice, dimensions, insets, isKeyboardVisible, keyboardHeight);

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" style="dark" />

      {/* Background Image - responsive height */}
      <ImageBackground
        source={IMAGES.login}
        style={[styles.bgImage, dynamicStyles.bgImage]}
        resizeMode="cover"
      />
      
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <Animated.View
          style={[
            styles.cardContainer,
            dynamicStyles.cardContainer,
            { 
              transform: [
                { translateY }, 
                { scale: cardScale }
              ] 
            }
          ]}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollView}
            contentContainerStyle={[styles.scrollContent, dynamicStyles.scrollContent]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            {!isOtpSend ? (
              <View style={[styles.content, dynamicStyles.content]}>
                <View style={[styles.logoContainer, dynamicStyles.logoContainer]}>
                  <Image
                    source={IMAGES.yolohealthlogo}
                    resizeMode="contain"
                    style={[styles.logo, dynamicStyles.logo]}
                  />
                  <Text style={[styles.title, dynamicStyles.title]}>
                    Welcome Back Doctor
                  </Text>
                  <Text style={[styles.instruction, dynamicStyles.instruction]}>
                    Connect with patients anytime, anywhere
                  </Text>
                </View>

                <View style={[styles.inputWithPrefix, dynamicStyles.inputWithPrefix]}>
                  <TouchableOpacity onPress={() => setOpenCountryCodeModal(true)}>
                    <CountryPicker
                      {...{
                        countryCode,
                        onSelect,
                        withCallingCode: true,
                        withFilter: true,
                      }}
                      onClose={() => setOpenCountryCodeModal(false)}
                      visible={openCountryCodeModal}
                    />
                  </TouchableOpacity>
                  <Text style={styles.prefix}>{callingCode}</Text>
                  <TextInput
                    style={[styles.mobileInput, dynamicStyles.input]}
                    onChangeText={handleMobileChange}
                    value={mobile}
                    placeholder="Mobile Number"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    maxLength={countryCode === "IN" ? 10 : 15}
                    returnKeyType="done"
                  />
                </View>

                <View style={[styles.termsContainer, dynamicStyles.termsContainer]}>
                  <CheckBox 
                    value={agree} 
                    onValueChange={setAgree} 
                    tintColors={{ true: COLORS.primary, false: '#CCCCCC' }}
                  />
                  <Text style={[styles.termsText, dynamicStyles.termsText]} >
                    I accept the{" "}
                    <Text style={styles.termsLink} onPress={()=>router.push("/terms-conditions")}>terms of service</Text>{" "}
                    and{" "}
                    <Text style={styles.termsLink} onPress={()=>router.push("/privacy-policy")}>privacy policy</Text>
                  </Text>
                </View>

                <TouchableOpacity
                  style={[styles.loginButton, dynamicStyles.loginButton, { opacity: sendingOTP ? 0.7 : 1 }]}
                  onPress={onSubmitMobile}
                  disabled={sendingOTP}
                >
                  {sendingOTP ? (
                    <ActivityIndicator color="white" size="large" />
                  ) : (
                    <Text style={[styles.loginButtonText, dynamicStyles.buttonText]}>
                      Continue
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            ) : (
              <View style={[styles.content, dynamicStyles.content]}>
                <View style={[styles.animationContainer, dynamicStyles.animationContainer]}>
                  <LottieView
                    source={require("../assets/images/otp-verification-successful.json")}
                    autoPlay
                    loop
                    style={[styles.lottieAnimation, dynamicStyles.lottieAnimation]}
                  />
                </View>
                
                <Text style={[styles.otptitle, dynamicStyles.otptitle]}>
                  Enter verification code
                </Text>
                
                <View style={styles.otpHeaderContainer}>
                  <Text style={[styles.otpsubtitle, dynamicStyles.otpsubtitle]}>
                    OTP Sent to {callingCode} {mobile}
                  </Text>
                  <TouchableOpacity onPress={() => {
                    setMobile("")
                    setAgree(false)
                    setIsOtpSend(false)
                  }}>
                    <Edit 
                      color={COLORS.primary} 
                      size={isTabletDevice ? 24 : 20} 
                      style={{ marginBottom: 10 }} 
                    />
                  </TouchableOpacity>
                </View>

                <OTPTextInput
                  handleTextChange={handleOtpChange}
                  inputCount={6}
                  keyboardType="numeric"
                  tintColor="#1b9ed9"
                  offTintColor="#D1D5DB"
                  containerStyle={[styles.otpContainer, dynamicStyles.otpContainer]}
                  textInputStyle={[styles.otpInput, dynamicStyles.otpInput]}
                />

                <TouchableOpacity
                  style={[styles.loginButton, dynamicStyles.loginButton, { opacity: sendingOTP ? 0.7 : 1 }]}
                  onPress={onSubmitVerify}
                  disabled={sendingOTP}
                >
                  {sendingOTP ? (
                    <ActivityIndicator color="white" size="large" />
                  ) : (
                    <Text style={[styles.loginButtonText, dynamicStyles.buttonText]}>
                      Verify & Continue
                    </Text>
                  )}
                </TouchableOpacity>

                {timer > 0 ? (
                  <Text style={[styles.otpverifiy, dynamicStyles.otpverifiy]}>
                    Get verification code again in{" "}
                    <Text style={styles.timerText}>
                      00:{timer < 10 ? `0${timer}` : timer}
                    </Text>
                  </Text>
                ) : (
                  <TouchableOpacity onPress={handleResendOTP}>
                    <Text style={[styles.resendText, dynamicStyles.resendText]}>
                      Resend OTP
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

// Function to generate dynamic styles based on orientation and device
function getDynamicStyles(isLandscape: boolean, isTabletDevice: boolean, dimensions: any, insets: any, isKeyboardVisible: boolean, keyboardHeight: number) {
  const { width, height } = dimensions;
  
  return StyleSheet.create({
    bgImage: {
      height: isKeyboardVisible 
        ? (isLandscape 
          ? (isTabletDevice ? height * 0.2 : height * 0.15)
          : (isTabletDevice ? height * 0.25 : height * 0.2)
        )
        : (isLandscape 
          ? (isTabletDevice ? height * 0.35 : height * 0.25)
          : (isTabletDevice ? height * 0.4 : height * 0.38)
        )
    },
    cardContainer: {
      marginTop: isKeyboardVisible ? -10 : (isLandscape ? -100 : -20),
      paddingTop: isKeyboardVisible 
        ? (isLandscape ? 10 : 15)
        : (isLandscape 
          ? (isTabletDevice ? 20 : 15)
          : (isTabletDevice ? 25 : 20)
        ),
      paddingHorizontal: isLandscape && isTabletDevice 
        ? width * 0.1 
        : (isTabletDevice ? 32 : 24),
      // paddingBottom: Math.max(insets.bottom || 20, 20),
      minHeight: isKeyboardVisible 
        ? height - keyboardHeight - (isLandscape ? height * 0.15 : height * 0.2)
        : undefined,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: isKeyboardVisible 
        ? 'flex-start'
        : (isLandscape ? 'flex-start' : 'center'),
      paddingBottom: isKeyboardVisible ? 20 : 0,
    },
    content: {
      gap: isKeyboardVisible
        ? (isLandscape ? 8 : 12)
        : (isLandscape 
          ? (isTabletDevice ? 15 : 12)
          : (isTabletDevice ? 25 : 20)
        )
    },
    logoContainer: {
      marginBottom: isKeyboardVisible
        ? (isLandscape ? 5 : 8)
        : (isLandscape 
          ? (isTabletDevice ? 10 : 5)
          : (isTabletDevice ? 15 : 10)
        )
    },
    logo: {
      height: isKeyboardVisible
        ? (isLandscape ? 40 : 50)
        : (isLandscape 
          ? (isTabletDevice ? 60 : 50)
          : (isTabletDevice ? 90 : 80)
        ),
      width: isKeyboardVisible
        ? (isLandscape ? 100 : 130)
        : (isLandscape 
          ? (isTabletDevice ? 140 : 120)
          : (isTabletDevice ? 200 : 180)
        ),
    },
    title: {
      fontSize: isKeyboardVisible
        ? responsiveFontSize(2.2)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(2.2) : responsiveFontSize(2.5))
          : (isTabletDevice ? responsiveFontSize(2.5) : responsiveFontSize(3))
        ),
    },
    instruction: {
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.5)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.4) : responsiveFontSize(1.6))
          : (isTabletDevice ? responsiveFontSize(1.6) : responsiveFontSize(1.8))
        ),
    },
    inputWithPrefix: {
      height: isTabletDevice ? 70 : 65,
      paddingHorizontal: isTabletDevice ? 20 : 16,
    },
    input: {
      fontSize: isTabletDevice ? 20 : 18,
    },
    termsContainer: {
      marginTop: isKeyboardVisible ? -5 : (isLandscape ? 0 : 5),
    },
    termsText: {
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.4)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.4) : responsiveFontSize(1.5))
          : (isTabletDevice ? responsiveFontSize(1.6) : responsiveFontSize(1.7))
        ),
    },
    loginButton: {
      height: isTabletDevice ? 60 : 55,
    },
    buttonText: {
      fontSize: isTabletDevice ? 18 : 16,
    },
    animationContainer: {
      marginBottom: isKeyboardVisible ? 0 : (isLandscape ? 5 : 10),
    },
    lottieAnimation: {
      width: isKeyboardVisible
        ? (isLandscape ? 40 : 60)
        : (isLandscape 
          ? (isTabletDevice ? 60 : 50)
          : (isTabletDevice ? 90 : 80)
        ),
      height: isKeyboardVisible
        ? (isLandscape ? 40 : 60)
        : (isLandscape 
          ? (isTabletDevice ? 60 : 50)
          : (isTabletDevice ? 90 : 80)
        ),
    },
    otptitle: {
      fontSize: isKeyboardVisible
        ? responsiveFontSize(2.2)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(2.2) : responsiveFontSize(2.5))
          : (isTabletDevice ? responsiveFontSize(2.8) : responsiveFontSize(3))
        ),
    },
    otpsubtitle: {
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.5)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.6) : responsiveFontSize(1.8))
          : (isTabletDevice ? responsiveFontSize(1.8) : responsiveFontSize(2))
        ),
    },
    otpContainer: {
      marginVertical: isKeyboardVisible ? 8 : (isLandscape ? 10 : 15),
    },
    otpInput: {
      width: isTabletDevice 
        ? responsiveWidth(isLandscape ? 8 : 10)
        : responsiveWidth(isLandscape ? 10 : 12),
      height: isTabletDevice 
        ? responsiveWidth(isLandscape ?6 : 11)
        : responsiveWidth(isLandscape ? 11 : 13),
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.8)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.8) : responsiveFontSize(2))
          : (isTabletDevice ? responsiveFontSize(2) : responsiveFontSize(2.3))
        ),
    },
    otpverifiy: {
      marginTop: isKeyboardVisible ? -8 : (isLandscape ? -5 : -10),
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.4)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.4) : responsiveFontSize(1.6))
          : (isTabletDevice ? responsiveFontSize(1.6) : responsiveFontSize(1.8))
        ),
    },
    resendText: {
      marginTop: isKeyboardVisible ? -8 : (isLandscape ? -5 : -10),
      fontSize: isKeyboardVisible
        ? responsiveFontSize(1.4)
        : (isLandscape
          ? (isTabletDevice ? responsiveFontSize(1.4) : responsiveFontSize(1.6))
          : (isTabletDevice ? responsiveFontSize(1.6) : responsiveFontSize(1.8))
        ),
    },
  });
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF" 
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  bgImage: { 
    width: "100%" 
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  cardContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  content: {},
  logoContainer: { 
    alignItems: "center",
  },
  logo: {},
  title: {
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
    marginTop: 10,
  },
  instruction: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 5,
  },
  inputWithPrefix: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  prefix: { 
    fontSize: 18, 
    color: "#1E293B", 
    marginRight: 8 
  },
  mobileInput: { 
    flex: 1, 
    color: "#1E293B" 
  },
  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  termsText: { 
    marginLeft: 6, 
    color: "#64748B",
    flex: 1,
  },
  termsLink: { 
    color: COLORS.primary, 
    fontWeight: "bold" 
  },
  loginButton: {
    backgroundColor: "#1b9ed9",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    
  },
  loginButtonText: { 
    fontWeight: "bold", 
    color: "#FFFFFF" 
  },
  animationContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  lottieAnimation: {},
  otptitle: {
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
  },
  otpHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  otpsubtitle: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: 10,
  },
  otpContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    color: '#1E293B',
  },
  otpverifiy: { 
    textAlign: "center", 
    color: "#64748B",
  },
  timerText: { 
    fontWeight: "bold", 
    color: "#1b9ed9" 
  },
  resendText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "#1b9ed9",
  },
});