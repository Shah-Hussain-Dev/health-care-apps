import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LucideIcon from 'react-native-vector-icons/Feather';
import DropDownPicker from 'react-native-dropdown-picker';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import {ThemeProps, useTheme} from 'configs/theme/ThemeProvider';
import {Colors} from 'configs';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import LinearGradient from 'react-native-linear-gradient';
import {
  addAbhaAddress,
  getAbhaAddressSuggestions,
} from 'services/abha/abhaService';
import {useDispatch} from 'react-redux';
import {setAbhaAddress} from 'redux/reducers/abhaSlice';
import {showNotification} from 'utils/toastNotification/notifications';

const AbhaAddressScreen = ({onNext}) => {
  const [abhaAddress, setAbha] = useState('');
  const {theme} = useTheme();
  const styles = createStyles(theme);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState<{label: string; value: string}[]>([]);
  const {phrAddress, txnId} = useSelector((state: RootState) => state.abha);
  const dispatch = useDispatch();
  console.log('Transaction ID:', txnId);
  useEffect(() => {
    if (txnId) {
      (async () => {
        try {
          const res = await getAbhaAddressSuggestions(txnId);
          console.log('Suggestions:', res);
          if (res?.abhaAddressList?.length) {
            const mapped = res.abhaAddressList.map((s: string) => ({
              label: s,
              value: s,
            }));
            setItems(mapped);
            // setValue(mapped[0]?.value || null);
          }
        } catch (err) {
          console.error('Suggestion API error:', err);
        }
      })();
    }
  }, [txnId]);

  const handleCheckAvailability = async () => {
 const finalAddress = abhaAddress || phrAddress;
    if (!finalAddress) {
      showNotification('error', 'Error', 'Please enter an ABHA Address');
      return;
    }

    try {
      const res = await addAbhaAddress(txnId);
      console.log('Add ABHA Address Response:', res);

      if (res?.status_code === 200) {
        dispatch(setAbhaAddress(finalAddress));
        showNotification(
          'success',
          'Success',
          'ABHA address added successfully!',
        );
        onNext(); 
      } else {
        showNotification(
          'success',
          'Success',
          res?.data?.error?.message || 'Something went wrong',
        );
          dispatch(setAbhaAddress(finalAddress));
        onNext(); 
      }
    } catch (err) {
      console.error('Add ABHA error:', err);
      showNotification('error', 'Error', 'Failed to add ABHA Address');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CREATE ABHA ADDRESS</Text>

      <View style={styles.formCard}>
        <Text style={styles.label}>Enter ABHA Address</Text>
        <TextInput
          style={styles.input}
          placeholder={'Enter ABHA Address'}
          value={abhaAddress || phrAddress}
          onChangeText={text => {
            setAbha(text); 
            dispatch(setAbhaAddress(text)); 
          }}
        />

        <Text style={styles.label}>Suggested ABHA Addresses</Text>
        <DropDownPicker
          open={open}
          value={value}
          items={items}
          setOpen={setOpen}
          setValue={setValue}
          setItems={setItems}
          placeholder="Select a suggested address"
          placeholderStyle={{
            color: theme.text,
            fontSize: responsiveFontSize(2),
          }}
          textStyle={{color: theme.headingText}}
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownContainer}
          zIndex={2000}
          zIndexInverse={1000}
          listMode="SCROLLVIEW"
          labelStyle={{color: theme.text}}
          ArrowDownIconComponent={() => (
            <LucideIcon name="chevron-down" size={20} color="#fff" />
          )}
          ArrowUpIconComponent={() => (
            <LucideIcon name="chevron-up" size={22} color="#fff" />
          )}
          onChangeValue={val => {
            if (val) setAbha(val);
            dispatch(setAbhaAddress(val));  
          }}
        />
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleCheckAvailability}
        style={{width: '100%'}}>
        <LinearGradient
          colors={[Colors.primary, Colors.BlueCrayola]}
          style={styles.button}>
          <Text style={styles.buttonText}>Check Availability</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default AbhaAddressScreen;

const createStyles = (theme: ThemeProps) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.glassBackground,
      padding: 20,
      marginTop: 12,
      borderRadius: 12,
      alignItems: 'center',
    },
    header: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.primary,
      marginBottom: 20,
    },
    formCard: {
      width: '100%',
      maxWidth: 500,
      backgroundColor: theme.glassBackground,
      padding: 20,
      borderRadius: 12,
      marginTop: 20,
      zIndex: 1000,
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
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      marginBottom: 16,
      backgroundColor: theme.background,
      color: theme.subText,
    },
    dropdown: {
      // borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.background,
      color: theme.subText,
      borderRadius: 8,
      marginBottom: 8,
      zIndex: 2000,
    },
    dropdownContainer: {
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.background,
      color: theme.subText,
      zIndex: 2000,
    },
    button: {
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 15,
      paddingHorizontal: 12,
      width: '100%',
      // maxWidth: 500,
    },
    buttonText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: responsiveFontSize(2),
    },
  });
