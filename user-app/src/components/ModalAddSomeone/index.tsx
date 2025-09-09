import { Colors } from 'configs';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import Text from 'elements/Text';
import React, {
  memo,
  useEffect,
  useRef,
  useState
} from 'react';
import CameraIcon from 'react-native-vector-icons/MaterialIcons';

import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import GalleryIcon from 'react-native-vector-icons/FontAwesome';
import Theme from 'style/Theme';
import scale from 'utils/scale';
// import TextInput from 'elements/InputItem';
import Line from 'elements/Layout/Line';
import { dataPerson } from 'type/healthyQuestion';
// import InputItem from 'components/InputItem';
import axios from 'axios';
import { CustomText } from 'components/Text/CustomText';
import { ADD_PROFILE, UPDATE_MEMBER_PROFILE } from 'configs/Const';
import { useTheme } from 'configs/theme/ThemeProvider';
import { AVATAR } from 'images/Avatar';
import moment from 'moment';
import { LogBox } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import ImagePicker from 'react-native-image-crop-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { IconButton } from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import { getItem } from 'utils/localStorage/asynStorage';
import {
  getToastConfig,
  showNotification
} from 'utils/toastNotification/notifications';
import validationEmail from 'utils/validation/email';
import { trimSpaces } from 'utils/validation/trimString';
import RBSheet from 'react-native-raw-bottom-sheet';
import { use } from 'i18next';
import { useTranslation } from 'react-i18next';
interface Props {
  addSomeone?: (item: dataPerson) => void;
  open: () => void;
  setIsNewUserAdded?: React.Dispatch<React.SetStateAction<boolean>>;
  close: () => void;
  isEdit?: boolean;
  editedUser?:any;
}
const toastConfig = getToastConfig();
const ModalAddSomeone = memo(
  ({open, close, addSomeone, setIsNewUserAdded, isEdit=false, editedUser}: Props) => {
    const [name, setName] = useState('');
    const {t} = useTranslation();
    const [email, setEmail] = useState('');
    const [age, setAge] = useState<number>(0);
    const refRBSheet: React.MutableRefObject<any> = useRef();
    const [height, setHeight] = useState();
    const [weight, setWeight] = useState();
    const [dob, setDob] = useState('DOB');
    const [photo, setPhoto] = useState({
       name:'',
       type: 'image/jpeg',
       uri: '',
       img_url: '',
       isBase64: true,
     });
    const [relationship, setRelationship] = useState('');
    const [kioskId, setKioskId] = useState('TESTLKO001');
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    const [loading, setLoading] = useState(false);
    const [openGenderPick, setOpenGenderPick] = useState(false);
    const [openRelationPicker, setOpenRelationPicker] = useState(false);
    const [newUser, setNewUser] = useState([]);
    const {theme, toggleTheme, isDarkMode} = useTheme();
    const [selectedGender, setSelectedGender] = useState('');
    const [items, setItems] = useState([
      {label: 'Male', value: 'Male'},
      {label: 'Female', value: 'Female'},
    ]);
    const [relations, setRelations] = useState([
      {label: 'Brother', value: 'Brother'},
      {label: 'Sister', value: 'Sister'},
      {label: 'Father', value: 'Father'},
      {label: 'Mother', value: 'Mother'},
      {label: 'Son', value: 'Son'},
      {label: 'Dautghter', value: 'Dautghter'},
      {label: 'Others', value: 'Others'},
    ]);
    const [errors, setErrors] = useState<any>({});

    const showDatePicker = () => {
      setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
      setDatePickerVisibility(false);
    };

    const resetForm = () => {
      setName('');
      setEmail('');
      setAge(0);
      setHeight('');
      setWeight('');
      setDob('');
      setPhoto({
          uri: "",
          name: "", // Set the dynamic image name
          type:"",
          img_url: "",
          isBase64: true,
        });
      setRelationship('');
    };

    const handleConfirm = (date: string) => {
      const formattedBirthdate = moment(date).format('YYYY-MM-DD');

      // Calculate current age
      const currentYear = moment().year();
      const birthYear = moment(date).year();
      const age = currentYear - birthYear;

      // Validate age
      if (age < 18 || age > 100) {
        showNotification('error', 'Error', 'Date of Birth must result in an age between 18 and 100 years.');
        return;
      }

      setAge(age);
      setDob(formattedBirthdate);
      hideDatePicker();
    };

    const handleImagePicker = async (type:string) => {
      try {
    
        let image;
      refRBSheet.current.close();
      if (type === 'gallery') {
        image = await ImagePicker.openPicker({
          width: 200,
          height: 200,
          compressImageMaxHeight: 200,
          compressImageMaxWidth: 200,
          cropping: true,
          // cropperCircleOverlay: true,
          mediaType: 'photo',
          includeBase64: true,
          compressImageQuality: 0.5,
        });
      } else {
        image = await ImagePicker.openCamera({
          width: 200,
          height: 200,
          compressImageMaxHeight: 200,
          compressImageMaxWidth: 200,
          cropping: true,
          // cropperCircleOverlay: true,
          mediaType: 'photo',
          includeBase64: true,
          compressImageQuality: 0.5,
        });
      }
        // Generate a dynamic name for the image
        const timestamp = new Date().getTime();
        const imageName = `image_${timestamp}`;
        const base64Data = `data:image/jpeg;base64,${image.data}`;
        setPhoto({
          uri: image.path,
          name: imageName, // Set the dynamic image name
          type: image.mime,
          img_url: base64Data,
          isBase64: true,
        });
      } catch (error) {
        showNotification('error', 'Error', 'Image not supported');
      }
    };

    useEffect(() => {
      LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
    }, []);

    useEffect(() => {
      if (isEdit && editedUser) {
        setName(editedUser?.name);
        setEmail(editedUser?.email);
        setAge(editedUser?.age);
        setHeight(editedUser?.height?.toString());
        setWeight(editedUser?.weight?.toString());
        setDob(editedUser?.date_of_birth);
        // Fix gender capitalization for dropdown
        const genderValue = editedUser?.gender
          ? editedUser.gender.charAt(0).toUpperCase() + editedUser.gender.slice(1).toLowerCase()
          : '';
        setSelectedGender(genderValue);
        setKioskId(editedUser?.kiosk_id);
        // Use photo or image_url for avatar
        setPhoto({
          uri: editedUser.photo || editedUser.image_url || '',
          name: editedUser.name || '',
          type: 'image/jpeg',
          img_url: editedUser.photo || editedUser.image_url || '',
          isBase64: false,
        });
        // Set other fields if necessary
      }
    }, [isEdit, editedUser]);

    console.log("editedUser",editedUser)
    const addNewUser = async () => {
      setLoading(true);
      let newErrors: any = {};
      if (!name) {
        newErrors.name =t('forms.add_member.error_name_required');
      }
      if (email && !validationEmail(email.trim())) {
        newErrors.email = t('forms.add_member.error_invalid_email');
      }
      if (age <= 18) {
        newErrors.dob = t('forms.add_member.error_age_required2');
      }
      if (age >= 100) {
        newErrors.dob = t('forms.add_member.error_age_required3');
      }
      const heightNum = Number(height);
      if (height && heightNum < 36) {
        newErrors.height =t('forms.add_member.error_height_required');
      }
      if (height && heightNum > 272) {
        newErrors.height =t('forms.add_member.error_height_required2');
      }
      const weightNum = Number(weight);
      if (weight && weightNum <= 15) {
        newErrors.weight = t('forms.add_member.error_weight_required');
      }
      if (dob === 'DOB') {
        newErrors.dob = t('forms.add_member.error_dob_required');
      }
      if (!kioskId) {
        newErrors.kioskId = 'Kiosk ID is required';
      }
      if (!selectedGender) {
        newErrors.gender = t('forms.add_member.error_gender_required');;
      }
      setErrors(newErrors);
      setLoading(false);
      if (Object.keys(newErrors).length > 0) {
        return;
      }
      setLoading(true);
      // All fields are valid, proceed with adding new user
      let authToken = await getItem('token');
      try {
        if (authToken) {
           let isBase64 = photo?.img_url === editedUser?.photo ? false : true;
          const payload = {
            name: trimSpaces(name),
            age: age,
            height: trimSpaces(height),
            weight: trimSpaces(weight),
            date_of_birth: dob,
            email: trimSpaces(email),
            gender: selectedGender.toLowerCase(),
            photo: photo?.img_url,
            kiosk_id: trimSpaces(kioskId),
            isBase64: isBase64,
          };
          const response = isEdit 
            ? await axios.post(UPDATE_MEMBER_PROFILE, {profile_id:editedUser?.id,...payload,}, {
                headers: {
                  Accept: 'application/json',
                  Authorization: `Bearer ${authToken}`,
                  'Content-Type': 'application/json',
                },
              })
            : await axios.post(ADD_PROFILE, payload, {
                headers: {
                  Accept: 'application/json',
                  Authorization: `Bearer ${authToken}`,
                  'Content-Type': 'application/json',
                },
              });
          const data = response.data;
          if (data.status) {
            showNotification('success', 'Success', data?.message);
            // If edit, update photo state with new image url if returned
            if (isEdit && data?.profile?.photo) {
              setPhoto({
                uri: data.profile.photo,
                name: name,
                type: 'image/jpeg',
                img_url: data.profile.photo,
                isBase64: false,
              });
            }
            resetForm();
            setTimeout(() => {
              if (setIsNewUserAdded) {
                setIsNewUserAdded(true);
              }
              close();
            }, 2800);
          } else {
            showNotification('error', 'Error', data?.message);
          }
          setLoading(false);
        }
      } catch (error) {
        // Handle server errors
        console.error('Server responded with:', error.message);
        if (error.response) {
          console.error('Error response data:', error.response.data);
          console.error('Error response status:', error.response.status);
        }
        showNotification('error', 'Error', 'Something went wrong!');
      } finally {
        setLoading(false);
      }
    };

    


    return (
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={styles.frame}>
            <CustomText variant="normal" fontWeight="semibold" style={{color:theme.headingText}}>
             {
              isEdit? t('profile.update_new_member') : t('profile.add_new_member') 
             }
            </CustomText>
          </View>
          {/* <Line style={{marginBottom: responsiveHeight(2)}} /> */}
          <ScrollView
            style={styles.frameInput}
            showsVerticalScrollIndicator={false}>
              <TouchableOpacity
                style={styles.profileContainer}
                onPress={()=>refRBSheet.current.open()}>
                {photo?.img_url ?  (
                  <Image
                    source={{uri: photo?.img_url}}
                    style={styles.profilePhoto}
                  />
                ): <Image source={AVATAR.dummy2} style={styles.profilePhoto} />}
                
                <View
                  style={{
                    position: 'absolute',
                    elevation: 4,
                    bottom: -20,
                    right: -12,
                  }}>
                  <IconButton
                    theme={{colors: {primary: 'gray'}}}
                    icon="camera"
                    size={15}
                    mode="contained"
                    onPress={()=>refRBSheet.current.open()}
                  />
                </View>
              </TouchableOpacity>
              <View
                style={[
                  styles.inputContainer,
                  {marginTop: responsiveHeight(3)},
                ]}>
                <CustomText style={[styles.label,{color:theme.subText}]}>
                  {t('forms.add_member.name')} <Text style={{color: 'red', fontSize: 13}}>*</Text>
                </CustomText>
                <TextInput
                  placeholder={t('forms.add_member.name')}
                  placeholderTextColor={theme.subText}
                  style={[styles.inputStyle,{color:theme.headingText}]}
                  value={name}
                  onChangeText={setName}
                />
                {errors.name && <Text style={styles.textError}>{errors.name}</Text>}
              </View>
              <View style={styles.inputContainer}>
                <Text style={[styles.label,{color:theme.subText}]}>
                  {t('forms.add_member.email')}
                </Text>
                <TextInput
                  placeholder={t('forms.add_member.email')}
                  placeholderTextColor={theme.subText}
                  style={[styles.inputStyle,{color:theme.headingText}]}
                  value={email}
                  keyboardType="email-address"
                  onChangeText={text => setEmail(text?.toLowerCase())}
                />
                {errors.email && <Text style={styles.textError}>{errors.email}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.label,{color:theme.subText}]}>
                  {t('forms.add_member.date_of_birth')}
                  <Text style={{color: 'red', fontSize: 13}}> *</Text>
                </Text>
                <TouchableOpacity
                  onPress={showDatePicker}
                  style={styles.datePickler}>
                  <IconButton
                    icon="calendar"
                    iconColor={theme.headingText}
                    size={25}
                  />
                  <Text
                    style={{
                      fontSize: responsiveFontSize(2),
                      color: theme.headingText,
                    }}>
                    { dob === 'DOB' ? t('forms.add_member.dob') : dob}
                  </Text>
                </TouchableOpacity>
                <DateTimePickerModal
                  isVisible={isDatePickerVisible}
                  mode="date"
                  onConfirm={handleConfirm}
                  onCancel={hideDatePicker}
                  maximumDate={moment().subtract(18, 'years').toDate()}
                  minimumDate={moment().subtract(100, 'years').toDate()}
                />
                {errors.dob && <Text style={styles.textError}>{errors.dob}</Text>}
              </View>
              <View style={styles.flexRow}>
                <View style={styles.inputContainer}>
                  <Text style={[styles.label,{color:theme.subText}]}>
                    {t('forms.add_member.height')}
                  
                  </Text>
                  <TextInput
                    value={height}
                    placeholderTextColor={theme.subText}
                    style={[styles.inputStyle,{color:theme.headingText}]}
                    keyboardType="number-pad"
                    onChangeText={text => setHeight(text.replace(/[^0-9]/g, ''))}
                
                    placeholder={t('forms.add_member.height')}
                  />
                  {errors.height && <Text style={styles.textError}>{errors.height}</Text>}
                </View>

                <View style={[styles.inputContainer, {marginLeft: 20}]}>
                  <Text style={[styles.label,{color:theme.subText}]}>
                    {t('forms.add_member.weight')}
                  </Text>
                  <TextInput
                    value={weight}
                    placeholderTextColor={theme.subText}
                    style={[styles.inputStyle,{color:theme.headingText}]}
                    onChangeText={text => setWeight(text.replace(/[^0-9]/g, ''))}
                    keyboardType="number-pad"
                   
                    placeholder={t('forms.add_member.weight')}
                  />
                  {errors.weight && <Text style={styles.textError}>{errors.weight}</Text>}
                </View>
              </View>
              {/* Gender */}

              <View style={[styles.flexRow]}>
                <View style={[styles.inputContainer]}>
                  <Text style={[styles.label,{color:theme.subText}]}>
                    {t('forms.add_member.gender')} <Text style={{color: 'red', fontSize: 13}}> *</Text>
                  </Text>
                 <DropDownPicker
                    open={openGenderPick}
                    style={[styles.selectGender,{backgroundColor:"transparent"}]}
                    placeholderStyle={{
                      color: theme.text,
                      fontSize: responsiveFontSize(2)
                    }}
                    textStyle={{color:theme.headingText}}
                    dropDownContainerStyle={{
                      borderColor: Colors.borderColor,
                      backgroundColor:theme.background,
                    
                    
                      // width: responsiveWidth(41),
                    }}
                    labelStyle={{color:theme.text}}
                    dropDownDirection="TOP"
                    placeholder="Gender"
                    
                    value={selectedGender}
                    items={items}
                    setOpen={setOpenGenderPick}
                    setValue={setSelectedGender}
                    setItems={setItems}
                  />
                  {errors.gender && <Text style={styles.textError}>{errors.gender}</Text>}
                </View>
                
              </View>

              {/* Relationship */}
              {/* <View style={styles.inputContainer}>
         <Text style={styles.label}>Relation <Text style={{color:"red",fontSize:13}}>*</Text></Text>
          <DropDownPicker
            open={openRelationPicker}
            style={styles.relationDropDown}
            placeholderStyle={{
              color: Colors.Gray,
            }}
            dropDownContainerStyle={{
              borderColor: Colors.borderColor,
            }}
            placeholder="Enter Your Relation "
            value={relationship}
            items={relations}
            setOpen={setOpenRelationPicker}
            setValue={setRelationship}
            setItems={setRelations}
          />
         </View> */}
      
          </ScrollView>
          <View style={styles.styleButton}>
          
            <ButtonLinear
            colors={[Colors.Gray,Colors.Gray]}
            white
            styleButton={{flex: 1}}
            style={{
              marginTop: 0,
              borderRadius: 8,
              alignItems: 'center',
              marginLeft: 5,
            }}
            title={'Cancel'}
            onPress={close}
            
          />
            <ButtonLinear
              white
              styleButton={{flex: 1}}
              style={{
                marginTop: 0,
                borderRadius: 8,
                alignItems: 'center',
                marginLeft: 5,
              }}
              title={isEdit ? 'Update' : 'Add'}
              onPress={addNewUser}
              loading={loading}
            />
          </View>
            <Toast config={toastConfig} position="bottom" />
          <RBSheet
          ref={refRBSheet}
          closeOnDragDown={true}
          height={responsiveHeight(20)}
          closeOnPressMask={true}
          customStyles={{
            wrapper: {
              backgroundColor: 'rgba(0,0,0,0.4)',
            },

            draggableIcon: {
              backgroundColor: Colors.Gray,
            },
          }}>
          <View className="pt-3 flex-row items-center px-4 justify-center  gap-x-5">
            <TouchableOpacity
              className="items-center"
              onPress={() => handleImagePicker('camera')}>
              <View
                className="items-center bg-blue-500 p-4 rounded-full  "
                style={{elevation: 4}}>
                <CameraIcon
                  name="camera-alt"
                  size={responsiveFontSize(3)}
                  color={Colors.White}
                />
              </View>
              <Text
                className="mt-2 text-slate-900 font-semibold"
                style={{fontSize: responsiveFontSize(2)}}>
                Camera
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="items-center"
              onPress={() => handleImagePicker('gallery')}>
              <View
                className="items-center bg-purple-500 p-4 rounded-full  "
                style={{elevation: 4}}>
                <GalleryIcon
                  name="photo"
                  size={responsiveFontSize(3)}
                  color={Colors.White}
                />
              </View>
              <Text
                className="mt-2 text-slate-900 font-semibold"
                style={{fontSize: responsiveFontSize(2)}}>
                Gallery
              </Text>
            </TouchableOpacity>
          </View>
        </RBSheet>
        
      </KeyboardAvoidingView>
    );
  },
);

export default ModalAddSomeone;

const styles = StyleSheet.create({
  container: {},
  frame: {
    paddingBottom: 10,
    alignItems: 'center',
  },
  textError:{

    fontSize: responsiveFontSize(1.6),
    // marginBottom: responsiveHeight(1),
    marginTop: responsiveHeight(1),
    color: Colors.Red,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  frameInput: {
    height: responsiveHeight(70),
    
  },
  styleButton: {
    ...Theme.flexRow,
    marginTop: scale(15),
    // marginBottom: responsiveHeight(5),
    justifyContent: 'center',
    gap:20
    
  },
  inputStyle: {
    borderWidth: 1,
    borderColor: Colors.borderColor,
    paddingHorizontal: responsiveWidth(3),
    borderRadius: 6,
    fontSize: responsiveFontSize(2),
    color: Colors.Dark,
  },
  label: {
    fontWeight: '600',
    fontSize: responsiveFontSize(1.6),
    marginBottom: responsiveHeight(1),
  },
  inputContainer: {
    marginVertical: responsiveHeight(1),
    flex: 1,
  },
  selectGender: {
    borderWidth: 1,
    
    // width: responsiveWidth(41),
    borderColor: Colors.borderColor,
  },
  selectRelation: {
    borderWidth: 1,
    borderColor: Colors.borderColor,
    marginTop: scale(24),
  },
  relationDropDown: {
    borderWidth: 1,
    borderColor: Colors.borderColor,
  },

  profileContainer: {
    // elevation: 4,
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    borderRadius: responsiveWidth(15),
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },
  profilePhoto: {
    height: responsiveWidth(22),
    width: responsiveWidth(22),
    borderRadius: responsiveWidth(15),
    borderWidth: 2,
    borderColor: Colors.WhiteSmoke,
  },
  profileBtn: {
    width: responsiveWidth(40),
    alignSelf: 'center',
    marginVertical: responsiveHeight(2.4),
  },
  datePickler: {
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
