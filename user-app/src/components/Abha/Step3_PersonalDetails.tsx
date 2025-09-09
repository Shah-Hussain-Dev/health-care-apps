import { Colors } from 'configs';
import { ThemeProps, useTheme } from 'configs/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { RootState } from 'redux/store/store';
import { getItem, getLocalItem } from 'utils/localStorage/asynStorage';

const Step3_ABHANumberScreen = ({onNext}) => {
  const {theme, isDarkMode} = useTheme();
    const styles = createStyles(theme);
    const { mobile, abhaNumber } = useSelector(
      (state: RootState) => state.abha
    );


   console.log("Mobile Number from Redux:", mobile,"abhaNumber",abhaNumber);

  return (
    <View style={styles.container}>
      

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.successTitle}>ABHA number has now been created!</Text>
        <Text style={styles.message}>
          Your mobile number <Text style={styles.bold}>{mobile}</Text> linked with ABHA and
          your ABHA number has now been created.
        </Text>

        <Text style={styles.abhaText}>
          Your ABHA number is{" "}
          <Text style={styles.abhaNumber}>{abhaNumber}</Text>
        </Text>

        <View style={styles.successRow}>
          <Icon name="check-circle" size={20} color="#28A745" />
          <Text style={styles.successMsg}>
            Aadhaar Authentication Successful
          </Text>
        </View>
      </View>

      {/* Next Button */}
      <TouchableOpacity activeOpacity={0.8} onPress={onNext}>
        <LinearGradient
         colors={[Colors.primary, Colors.BlueCrayola]}
          style={styles.nextBtn}>
          <Text style={styles.nextBtnText}>Next</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default Step3_ABHANumberScreen;

const createStyles =(theme:ThemeProps)=>
 StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
    marginTop: 5,
    marginBottom: 20,
    borderRadius: 12,
    
  },
  stepper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  step: {
    alignItems: 'center',
    flex: 1,
  },
 
  card: {
    backgroundColor: theme.glassBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.borderTransparent,
    padding: 20,
    marginBottom: 28,
   
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 10,
    color: theme.text,
  },
  message: {
    fontSize: 14,
    color: theme.subText,
    marginBottom: 12,
    lineHeight: 20,
  },
  bold: {
    fontWeight: '700',
    color: theme.text,
  },
  abhaText: {
    fontSize: 15,
    marginBottom: 16,
    color: theme.text,
  },
  abhaNumber: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.primary,
  },
  successRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  successMsg: {
    fontSize: 13,
    color: '#28A745',
    marginLeft: 6,
  },
  nextBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextBtnText: {
    color: 'white',
  fontSize: responsiveFontSize(2),
    fontWeight: '700',
  },
});
