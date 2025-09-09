import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import {Colors} from 'configs';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {loginUser} from 'services/abha/abhaService';
import {getToastConfig,showNotification,} from 'utils/toastNotification/notifications';
import { setItem } from 'utils/localStorage/asynStorage';
import { useDispatch } from 'react-redux';
import { setTxnId } from 'redux/reducers/abhaSlice';

const Step1_AadhaarInput = ({onNext}) => {
  const [selectAll, setSelectAll] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSelectAll = () => {
    const newValue = !selectAll;
    setSelectAll(newValue);
    setAgree1(newValue);
    setAgree2(newValue);
    setAgree3(newValue);
    setAgree4(newValue);
    setAgree5(newValue);
    setAgree6(newValue);
    setAgree7(newValue);
    setAgree8(newValue);
  };

  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [agree1, setAgree1] = useState(false);
  const [agree2, setAgree2] = useState(false);
  const [agree3, setAgree3] = useState(false);
  const [agree4, setAgree4] = useState(false);
  const [agree5, setAgree5] = useState(false);
  const [agree6, setAgree6] = useState(false);
  const [agree7, setAgree7] = useState(false);
  const [agree8, setAgree8] = useState(false);
  const {theme, isDarkMode} = useTheme();
  // const [txnId, setTxnId] = useState('');
  const styles = createStyles(theme);
  const dispatch = useDispatch();
  const handleContinue = () => {
    if (
      aadhaarNumber &&
      agree1 &&
      agree2 &&
      agree3 &&
      agree4 &&
      agree5 &&
      agree6 &&
      agree7 &&
      agree8
    ) {
      getAadhaarOtp();
    } else {
      // Alert.alert('Please enter Aadhaar number and accept all declarations');
      showNotification(
        'error',
        'Error',
        'Please enter Aadhaar number and accept all declarations',
      );
    }
  };

  const toastConfig = getToastConfig();
  const getAadhaarOtp = async () => {
    setLoading(true);
    const res = await loginUser(aadhaarNumber, 'aadhaar');
    console.log('Transaction ID:', res.data);
    console.log('AAdhar------', aadhaarNumber, typeof aadhaarNumber);
    if (res.status === 200 && res.data.txnId) {
      // setTxnId(res.data.txnId);
      setItem('txnId', res.data.txnId);
      dispatch(setTxnId(res.data.txnId));
      onNext({loginMethod: 'aadhaar', aadhaarNumber});
      // OTP sent successfully
      showNotification('success', 'Success', res.data.message);
    } else {
      showNotification('error', 'Error', 'Failed to get OTP');
    }
    setLoading(false);
  };

  return (
 <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}>
      
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
    
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Enter Aadhaar Number</Text>
      <Text style={styles.subtitle}>
        Your Aadhaar will be used to create your Ayushman Bharat Health Account
        (ABHA).
      </Text>

      {/* Aadhaar Input Box */}
      <View style={styles.inputContainer}>
        <Icon
          name="credit-card"
          size={22}
          color={Colors.primary}
          style={{marginRight: 10}}
        />
        <TextInput
          style={styles.input}
          placeholder="XXXX-XXXX-XXXX"
          placeholderTextColor="#999"
          keyboardType="numeric"
          maxLength={14} // includes 2 dashes
          value={aadhaarNumber}
          onChangeText={text => {
            // remove non-digits
            let cleaned = text.replace(/\D/g, '');
            // limit to 12 digits
            cleaned = cleaned.slice(0, 12);
            // add dash every 4 digits
            let formatted = cleaned.match(/.{1,4}/g)?.join('-') || '';
            setAadhaarNumber(formatted);
          }}
        />
      </View>

      {/* Declaration Section */}
      <View style={styles.declarationBox}>
        {/* Title stays fixed */}
        <View style={styles.declareRow}>
          <Text style={styles.declareTitle}>I hereby declare that</Text>
          <TouchableOpacity onPress={handleSelectAll}>
            <Icon
              name={selectAll ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>
        {/* Only checkbox content scrolls */}
        <ScrollView
          showsVerticalScrollIndicator={true}
          style={styles.declarationContent}
          contentContainerStyle={{paddingBottom: 10}}>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree1(!agree1)}>
            <Icon
              name={agree1 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I am voluntarily sharing my Aadhaar Number / Virtual ID issued by
              Unique Identification Authority of India (UIDAI) and my
              demographic information for the purpose of creating an Ayushman
              Bharat Health Account number (ABHA Number) and Ayushman Bharat
              Health Account Address(ABHA Address).
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree2(!agree2)}>
            <Icon
              name={agree2 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I authorize NHA to use my aadhaar number/Virtual ID for performing
              Aadhaar based authentication with UIDAI as per the provisions of
              the Aadhaar Targeted Delivery of Financial and other Subsidies,
              Benefits and Services Act, 2016. for the aforementioned purpose. I
              understand that UIDAI will share my e-KYC details or response of
              "Yes" with NHA upon successful authentication.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree3(!agree3)}>
            <Icon
              name={agree3 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I intend to create Ayushman Bharat Health Account Number (ABHA
              Number) and Ayushman Bharat Health Account Address (ABHA Address)
              using docuument other than Aadhaar.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree4(!agree4)}>
            <Icon
              name={agree4 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I consent to usage of my ABHA address and ABHA number for linking
              of my legacy(past) health records and those which will be
              generated during this encounter.
            </Text>
          </TouchableOpacity>

          {/* Example repeated for scroll */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree5(!agree5)}>
            <Icon
              name={agree5 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I authorize the sharing of my health records with healthcare
              providers for the purpose of providing healthcare services to me
              during this encounter.
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree6(!agree6)}>
            <Icon
              name={agree6 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I consent to the anonymization and subsequent use of my health
              records for public health purpose.
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree7(!agree7)}>
            <Icon
              name={agree7 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I confirm that I have truly informed and explained the beneficiary
              of the content of consent for the aforementioned purpose.
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgree8(!agree8)}>
            <Icon
              name={agree8 ? 'check-box' : 'check-box-outline-blank'}
              size={22}
              color={Colors.primary}
            />
            <Text style={styles.checkboxText}>
              I have been explained about the consent as stated above and hereby
              provide my consent for the aforementioned purpose.
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Gradient Send OTP Button */}
      <TouchableOpacity onPress={handleContinue} disabled={loading} activeOpacity={0.8}>
        <LinearGradient
          colors={[Colors.primary, Colors.BlueCrayola]}
          style={styles.otpBtn}>
          <Text style={styles.otpBtnText}>
            {
              loading ? "Sending..." : "Send OTP"
            }
           
            </Text>
           
        </LinearGradient>
      </TouchableOpacity>
    </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Step1_AadhaarInput;
const createStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 22,
      marginTop: 10,
      borderRadius: 12,
      backgroundColor: theme.glassBackground,
    },
    title: {
      fontSize: 20,
      fontWeight: '700',
      marginBottom: 6,
      color: theme.headingText,
    },
    subtitle: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 18,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.2,
      borderColor: Colors.primary,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 5,
      backgroundColor: theme.background,
      elevation: 2,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 4,
      marginBottom: 20,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
    },
    declarationBox: {
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: 12,
      padding: 14,
      marginBottom: 20,
      backgroundColor: theme.background,
      elevation: 1,
    },
    declareTitle: {
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 8,
      color: theme.headingText,
    },
    declarationContent: {},
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 14,
    },
    checkboxText: {
      flex: 1,
      fontSize: 14,
      marginLeft: 10,
      color: theme.subText,
      lineHeight: 20,
    },
    otpBtn: {
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent:'center',
      
    },
    otpBtnText: {
      color: 'white',
      fontSize: responsiveFontSize(2),
      fontWeight: '700',
      letterSpacing: 0.5,
    },
    declareRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
  });
