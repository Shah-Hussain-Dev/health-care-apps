import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import {Colors} from 'configs';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {
  mobileUpdate,
  verifyAadhaarOtp,
  verifyMobileNumber,
} from 'services/abha/abhaService';
import {getItem, setItem, setLocalItem} from 'utils/localStorage/asynStorage';
import {showNotification} from 'utils/toastNotification/notifications';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { setAbhaNumber, setPhone, setPhrAddress, setProfileToken } from 'redux/reducers/abhaSlice';
import { useDispatch } from 'react-redux';

const Step2_MobileVerification = ({onNext}) => {
  const [mobile, setMobile] = useState(''); // pre-filled from Aadhaar
  const [otp, setOtp] = useState('');
  const [updateOtp, setUpdateOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false); // NEW
  const [showUpdatedOtpBox, setShowUpdatedOtpBox] = useState(false); // NEW
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const {theme, isDarkMode} = useTheme();
 
  // const [txnId, setTxnId] = useState('');
  const styles = createStyles(theme);
  const [updatedMobileNumber, setUpdatedMobileNumber] = useState('');
const { txnId } = useSelector(
  (state: RootState) => state.abha
);

console.log("Transaction ID:", txnId);
const dispatch = useDispatch();
  // Countdown timer for Resend OTP
  useEffect(() => {
    let interval;
    if (isOtpSent && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isOtpSent, timer]);





  const OtpVerify = async () => {
    setLoading(true);
    console.log("Payload",{otp, mobile, txnId})
  const res = await verifyAadhaarOtp(otp, mobile, txnId);
  console.log('OTP Verification Response:', res.data);

  if (res.status === 401) {
    // Unauthorized → show mobile update UI
    setUnauthorized(true);
    setLoading(false);
    return;
  }

  if (res.status === 200 && res?.data?.ABHAProfile) {
    const apiMobile = res?.data?.ABHAProfile?.mobile;
    console.log("apiMobile", apiMobile);
    // ✅ Check if input mobile matches API mobile
    if (apiMobile && apiMobile === mobile) {
      // await setLocalItem("aadharData", {
      //   abha: res?.data?.ABHAProfile?.ABHANumber,
      //   phrAddress: res?.data?.phrAddress[0],
      //   mobile: apiMobile,
      // });
      dispatch(setAbhaNumber(res?.data?.ABHAProfile?.ABHANumber));
      dispatch(setPhone(res?.data?.ABHAProfile?.mobile));
      dispatch(setPhrAddress(res?.data?.ABHAProfile?.phrAddress[0]));
      dispatch(setProfileToken(res?.data?.tokens?.token));
      onNext({mobile});
    } else {
      // ❌ Not matching → ask to update mobile
      setUnauthorized(true);
      Alert.alert(
        "Mobile Mismatch",
        "The entered mobile number does not match Aadhaar records. Please update your mobile number."
      );
    }
    setLoading(false);
  } else {
    Alert.alert('Error', 'Failed to verify OTP');
    setLoading(false);
  }
  setLoading(false);
};



    const updateMobileNumber = async () => {
    const res = await mobileUpdate(updatedMobileNumber, 'mobile', txnId);
    console.log('Mobile Update Response:', res);

    if (res.status === 200 && res?.data?.txnId) {
      setTxnId(res?.data?.txnId);
      showNotification('success',"Success", res?.data?.message);
      setShowUpdatedOtpBox(true); // Show OTP box for updated number
    }
  };


   const verifyMobile = async () => {
    const res = await verifyMobileNumber(otp, txnId);
    console.log('Mobile Verification Response:', res);

    if (res.status === 200 && res?.data?.accounts?.length) {
      showNotification('success',"Success", res?.data?.message);

      onNext({mobile: updatedMobileNumber});
    }
  };

  return (
    <View style={styles.container}>
      {!unauthorized ? (
        <>
          {/* Aadhaar Authentication Flow */}
          <Text style={styles.title}>Aadhaar Authentication</Text>
          <Text style={styles.subtitle}>
            Enter OTP sent to your Aadhaar-linked mobile
          </Text>

          <TextInput
            style={styles.input}
            placeholder="6-digit OTP"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            maxLength={6}
          />

          <TextInput
            style={styles.input}
            placeholder="Enter Aadhaar linked mobile"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="numeric"
            maxLength={10}
          />

          <TouchableOpacity onPress={OtpVerify}>
            <LinearGradient colors={[Colors.primary, Colors.BlueCrayola]} style={styles.verifyBtn}>
              <Text style={styles.verifyBtnText}>{loading ? 'Verifying...' : 'Verify OTP'}</Text> 
              
            </LinearGradient>
             
          </TouchableOpacity>
        </>
      ) : (
        <>
          {/* Unauthorized → Update Mobile Flow */}
          {!showUpdatedOtpBox ? (
            <>
              <Text style={styles.title}>Update Mobile Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter new mobile number"
                value={updatedMobileNumber}
                onChangeText={setUpdatedMobileNumber}
                keyboardType="numeric"
                maxLength={10}
              />
              <TouchableOpacity onPress={updateMobileNumber}>
                <LinearGradient colors={[Colors.primary, Colors.BlueCrayola]} style={styles.verifyBtn}>
                  <Text style={styles.verifyBtnText}>{loading ? 'Submitting...' : 'Submit'}</Text>
                  
                </LinearGradient>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.title}>Verify Updated Mobile</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter OTP"
                value={updateOtp}
                onChangeText={setUpdateOtp}
                keyboardType="numeric"
                maxLength={6}
              />
              <TouchableOpacity onPress={verifyMobile}>
                <LinearGradient colors={[Colors.primary, Colors.BlueCrayola]} style={styles.verifyBtn}>
                  <Text style={styles.verifyBtnText}>{loading ? 'Verifying...' : 'Verify Mobile'}</Text>
                  
                </LinearGradient>
              </TouchableOpacity>
            </>
          )}
        </>
      )}
    </View>
  );
};

export default Step2_MobileVerification;

const createStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      marginTop: 12,
      marginBottom: 20,
      borderRadius: 12,
      backgroundColor: theme.glassBackground,
    },
    stepperText: {
      fontSize: 14,
      color: Colors.primary,
      fontWeight: '600',
      marginBottom: 6,
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: theme.headingText,
      marginBottom: 6,
    },
    subtitle: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 24,
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      marginBottom: 6,
      color: theme.text,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: 10,
      padding: 12,
      fontSize: 16,
      backgroundColor: theme.background,
      elevation: 2,
      shadowColor: '#000',
      marginBottom: 12,
      shadowOpacity: 0.08,
      shadowRadius: 4,
      color: theme.text,
    },
    mobileBox: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: 10,
      backgroundColor: theme.background,
      paddingHorizontal: 10,
    },
    prefix: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      marginRight: 8,
    },
    mobileInput: {
      flex: 1,
      height: 48,
      fontSize: 16,
      color: theme.text,
    },
    resendText: {
      fontSize: 14,
      color: theme.subText,
      marginTop: 6,
    },
    resendLink: {
      fontSize: 14,
      color: Colors.primary,
      fontWeight: '600',
      marginTop: 4,
    },
    verifyBtn: {
      marginTop: 28,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    verifyBtnText: {
      color: 'white',
      fontSize: responsiveFontSize(2),
      fontWeight: '700',
    },
  });
