import { apiCall } from "@/api/services/api";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { updateProfileLocally } from "@/store/profileSlice";
import { COLORS } from "@/styles/styles";
import { isTablet } from "@/utils/utils";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft, Camera } from "lucide-react-native";
import moment from "moment";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { updateDoctor } from "../../store/authSlice";

type FormDataType = {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  specialist: string;
  designation: string;
  qualification: string;
  bloodGroup: string;
  registration_number: string;
  experience: string;
  about: string;
  profile: string;
  signature: string;
  [key: string]: string;
};

export default function DoctorProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateField, setDateField] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    specialist: "",
    designation: "",
    qualification: "",
    bloodGroup: "",
    registration_number: "",
    experience: "",
    about: "",
    profile: "",
    signature: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const normalizeImageUri = (val?: string | null) => {
    if (!val) return "";
    if (val.startsWith("data:image") || val.startsWith("http")) return val;
    return `data:image/png;base64,${val}`;
  };

  const pickImage = async (field: string) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
      base64: true,
    });
    if (!result.canceled && result.assets?.length > 0) {
      setFormData((prev) => ({
        ...prev,
        [field]: `data:image/png;base64,${result.assets[0].base64}`,
      }));
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = moment(dateString);
    return date.isValid() ? date.format("DD-MM-YYYY") : "";
  };

  const getProfileData = async () => {
    setLoading(true);
    try {
      const result = await apiCall.getProfile();
      if (result.status) {
        const doc = result.data;
        dispatch(updateDoctor(doc));
        setFormData({
          name: doc.user?.full_name || "",
          email: doc.user?.email || "",
          phone: doc.user?.phone || "",
          dob: doc.user?.dob || "",
          gender:
            doc.user?.gender === 1
              ? "Male"
              : doc.user?.gender === 2
              ? "Female"
              : "Other",
          specialist: doc.specialist || "",
          designation: doc.user?.designation || "",
          qualification: doc.user?.qualification || "",
          bloodGroup: doc.user?.blood_group || "",
          experience: doc.experience?.toString() || "",
          about: doc.about || "",
          profile: normalizeImageUri(doc.user?.img_url),
          signature: normalizeImageUri(doc.digital_signature),
          registration_number: doc.registration_number?.toString() || "",
        });
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (error) {
      console.log("Error fetching profile", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProfileData();
  }, []);

  const validateForm = () => {
    let tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    // if (!formData.email.trim()) {
    //   tempErrors.email = "Email is required";
    // } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
    //   tempErrors.email = "Invalid email format";
    // }
   if (!formData.phone.trim()) {
    tempErrors.phone = "Phone is required";
  } else if (formData.phone.trim().length !==13) {
    tempErrors.phone = "Phone must be exactly 13 digits (including country code)";
  }
    if (!formData.dob) tempErrors.dob = "Date of birth is required";
    if (!formData.specialist) tempErrors.specialist = "Specialist is required";
    if (!formData.designation) tempErrors.designation = "Designation is required";
    if (!formData.qualification) tempErrors.qualification = "Qualification is required";
    if (!formData.bloodGroup) tempErrors.bloodGroup = "Blood group is required";
    if (!formData.experience) tempErrors.experience = "Experience is required";
    if (!formData.registration_number) tempErrors.registration_number = "Registration number is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const onSubmit = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const payload = {
        full_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dob: formData.dob,
        gender:
          formData.gender === "Male" ? 1 : formData.gender === "Female" ? 2 : 3,
        specialist: formData.specialist,
        designation: formData.designation,
        qualification: formData.qualification,
        blood_group: formData.bloodGroup,
        registration_number: formData.registration_number,
        experience: formData.experience,
        about: formData.about,
        img_url: normalizeImageUri(formData.profile),
        digital_signature: normalizeImageUri(formData.signature),
      };
      const response = await apiCall.updateProfile(payload);
      if (response.status) {
        console.log("response",JSON.stringify(response))
           dispatch(updateProfileLocally(response?.data?.profile));
        Alert.alert("Success", "Profile updated successfully!");
        navigation.goBack();
      } else {
        Alert.alert("Error", response.message || "Update failed");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = (
    field: string,
    label: string,
    placeholder: string,
    type: string = "text",
    options?: string[]
  ) => {
    if (type === "date") {
      return (
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{label}</Text>
          <TouchableOpacity
            style={[styles.input, errors[field] && styles.errorInput]}
            onPress={() => {
              setShowDatePicker(true);
              setDateField(field);
            }}
          >
            <Text style={{ color: formData[field] ? "#111" : "#9CA3AF" }}>
              {formData[field] ? formatDate(formData[field]) : placeholder}
            </Text>
          </TouchableOpacity>
          {errors[field] && (
            <Text style={styles.errorText}>{errors[field]}</Text>
          )}
          {showDatePicker && dateField === field && (
            <DateTimePicker
              value={formData[field] ? new Date(formData[field]) : new Date()}
              mode="date"
              maximumDate={new Date()}
              onChange={(_, date) => {
                setShowDatePicker(false);
                setDateField(null);
                if (date) {
                  setFormData((prev) => ({
                    ...prev,
                    [field]: moment(date).format("YYYY-MM-DD"),
                  }));
                }
              }}
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              themeVariant="light"
              textColor={COLORS.primary} // Android
              accentColor={COLORS.primary} // iOS
            />
          )}
        </View>
      );
    }
    
 if (type === "image") {
      return (
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{label}</Text>
          <TouchableOpacity
            style={[styles.imagePicker, errors[field] && styles.errorInput]}
            onPress={() => pickImage(field)}
          >
            <Text style={styles.imagePickerText}>
              {formData[field] ? "Change Image" : "Choose Image"}
            </Text>
          </TouchableOpacity>
          {formData[field] && (
            <View style={field === "signature" ? styles.signatureImageContainer : null}>
              <Image
                source={{ uri: formData[field] }}
                style={field === "profile" ? styles.profileImage : styles.signatureImage}
              />
            </View>
          )}
          {errors[field] && (
            <Text style={styles.errorText}>{errors[field]}</Text>
          )}
        </View>
      );
    }
    
    if (type === "select") {
      return (
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{label}</Text>
          <View style={[styles.selectContainer, errors[field] && styles.errorInput]}>
            {options?.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.selectOption,
                  formData[field] === option && styles.selectedOption,
                ]}
                onPress={() =>
                  setFormData((prev) => ({ ...prev, [field]: option }))
                }
              >
                <Text
                  style={[
                    styles.selectOptionText,
                    formData[field] === option && styles.selectedOptionText,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {errors[field] && (
            <Text style={styles.errorText}>{errors[field]}</Text>
          )}
        </View>
      );
    }
    
    return (
       <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, errors[field] && styles.errorInput, 
        { 
          backgroundColor: (type === "phone" || field === "email") ? "#F3F4F6" : "#fff",
          // Add this for email field specifically:
         
        }
      ]}
      placeholder={placeholder}
      value={formData[field]}
      onChangeText={(text) =>
        setFormData((prev) => ({ ...prev, [field]: text }))
      }
      keyboardType={type === "phone" || type === "number" ? "numeric" : "default"}
      maxLength={type === "phone" ? 14 : undefined}
      editable={type !== "phone" && field !== "email"} // Add email to the non-editable fields
    />
    {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
  </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.header}>
         <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
                  <ArrowLeft color={COLORS.primary} size={responsiveHeight(3)} />
                </TouchableOpacity>
        <Text style={styles.title}>Update Profile</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary}  style={styles.loader} />
        ) : (
          <>
            {/* Profile Image Section */}
            <View style={styles.profileSection}>
              <TouchableOpacity onPress={() => pickImage("profile")}>
                <Image
                  source={
                    formData.profile
                      ? { uri: formData.profile }
                      : require("@/assets/images/user-circle.png")
                  }
                  style={styles.profileImageLarge}
                />
                <View style={styles.editProfileIcon}>
                  <Text style={styles.editProfileText}><Camera size={20} color="#fff" /></Text>
                </View>
              </TouchableOpacity>
            </View>
            
            {/* Personal Information Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              {renderInput("name", "Full Name", "Enter your full name")}
              {renderInput("email", "Email", "Enter your email")}
              {renderInput("phone", "Phone Number", "Enter your phone", "phone")}
              {renderInput("dob", "Date of Birth", "Select date of birth", "date")}
              {renderInput("gender", "Gender", "Select gender", "select", [
                "Male",
                "Female",
                "Other",
              ])}
              {renderInput("bloodGroup", "Blood Group", "Enter blood group", "select", [
                "A+",
                "A-",
                "B+",
                "B-",
                "AB+",
                "AB-",
                "O+",
                "O-",
              ])}
            </View>
            
            {/* Professional Information Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Professional Information</Text>
              {renderInput("specialist", "Specialist", "Enter specialist")}
              {renderInput("designation", "Designation", "Enter designation")}
              {renderInput("qualification", "Qualification", "Enter qualification")}
              {renderInput("registration_number", "Registration Number", "Enter registration number")}
              {renderInput("experience", "Experience (years)", "Enter years of experience", "number")}
              {renderInput("about", "About", "Tell us about yourself")}
            </View>
            
            {/* Signature Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Digital Signature</Text>
              {renderInput("signature", "Signature Image", "", "image")}
            </View>
            
            <TouchableOpacity
              style={[styles.saveButton, isSubmitting && styles.disabledButton]}
              onPress={onSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveButtonText}>Update Profile</Text>
              )}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backButton: {
     marginRight: isTablet ? responsiveWidth(1.8) : responsiveWidth(3),
     padding: isTablet ? responsiveWidth(0.8) : responsiveWidth(1.5),
     borderRadius: 50,
     backgroundColor: '#e6f0fa',
   },
  title: {
    fontSize: isTablet ? responsiveFontSize(1.8) : responsiveFontSize(2.5),
    
    fontWeight: "bold",
    marginLeft: 16,
    color: "#000",
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  loader: {
    marginTop: 40,
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: 24,
    backgroundColor: "#fff",
    marginBottom: 16,
  },
  profileImageLarge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  editProfileIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  editProfileText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: COLORS.primary,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#444",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  errorInput: {
    borderColor: "red",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
  },
  imagePicker: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#f9f9f9",
    alignItems: "center",
  },
  imagePickerText: {
    color: COLORS.primary,
    fontWeight: "500",
    textAlign:"left"
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginTop: 8,
  },
 signatureImage: {
  width: 200,
  height: 80,
  resizeMode: "contain",
  alignSelf: 'flex-start', // Align to right
},
  selectContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  selectOption: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    backgroundColor: "#f9f9f9",
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  selectOptionText: {
    color: "#444",
  },
  selectedOptionText: {
    color: "#fff",
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 16,
  },
  disabledButton: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  signatureImageContainer: {
  
  marginTop: 8,
},
 // Add these new styles:
  datePicker: {
    backgroundColor: COLORS.primary,
  },
  datePickerText: {
    color: COLORS.primary,
  },

});