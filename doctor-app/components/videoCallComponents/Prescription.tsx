import { apiCall } from "@/api/services/api";
import useOrientation from "@/hooks/useOrientation";
import { COLORS } from "@/styles/styles";
import { Appointments, PrescriptionList } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { Trash2, X } from "lucide-react-native";
import moment from "moment";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Keyboard,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { responsiveHeight } from "react-native-responsive-dimensions";
import { isTablet } from '../../utils/utils';
type Props = {
  data: Appointments;
  onClose:any;
};


// Update the Prescription component
const Prescription = ({data,onClose}:Props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = React.useState(false);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [prescription, setPrescription] = React.useState<PrescriptionList[]>([]);
  const [pagination, setPagination] = React.useState({
    current_page: 1,
    per_page: 10,
    total: 0,
    last_page: 1
  });
    const orientation = useOrientation();

  useEffect(() => {
    getPrescriptionList();
  }, []);

const getPrescriptionList = async (page = 1, loadMore = false) => {
  if (loadMore) {
    if (pagination.current_page >= pagination.last_page) return;
    setLoadingMore(true);
  } else {
    setLoading(true);
  }

  try {
    const result = await apiCall.getPrescriptionList(page, pagination.per_page);

    if (result?.status) {
      const sorted = result?.data?.prescriptions?.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );

      if (loadMore) {
        setPrescription(prev => [...prev, ...sorted]);
      } else {
        setPrescription(sorted);
      }

      // ✅ Ensure pagination is never undefined
      if (result?.data?.pagination) {
        setPagination(result.data.pagination);
      } else {
        setPagination(prev => ({
          ...prev,
          current_page: page, // keep moving page forward
        }));
      }
    } else {
      console.log("Error fetching prescriptions:", result.message);
    }
  } catch (error) {
    console.log("API error:", error);
  } finally {
    if (loadMore) {
      setLoadingMore(false);
    } else {
      setLoading(false);
    }
  }
};

console.log("Prescription List:", prescription?.length);
const handleLoadMore = () => {
  if (
    !loadingMore &&
    pagination &&
    pagination.current_page < pagination.last_page
  ) {
    getPrescriptionList(pagination.current_page + 1, true);
  }
};

  const openPDF = (pdfUrl) => {
    if (pdfUrl) {
      Linking.openURL(pdfUrl).catch(() =>
        Alert.alert("Error", "Unable to open PDF.")
      );
    } else {
      Alert.alert("No PDF", "This prescription has no PDF.");
    }
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  };

  return (
    <>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={onClose}
      >
        <X size={20} color="gray" />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Prescriptions</Text>
            <TouchableOpacity onPress={() => getPrescriptionList()} style={styles.refreshIcon}>
              <Ionicons name="refresh" size={24}  color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          
          {/* Floating Button */}
          <TouchableOpacity
            style={[styles.fab,{ bottom: responsiveHeight(isTablet ? orientation ==="landscape" ?20:12: 22),}]}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add" size={28} color="#fff" />
          </TouchableOpacity>
          
          {/* List */}
          <View style={styles.listContainer}>
            {loading && prescription.length === 0 ? (
              <ActivityIndicator
                size="large"
                 color={COLORS.primary}
                style={{ marginTop: 20 }}
              />
            ) : (
              <FlatList
                data={prescription}
                
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <View style={styles.prescriptionCard}>
                    <View style={styles.cardHeader}>
                      <View>
                        <Text style={styles.cardTitle}>Prescription</Text>
                        <Text style={styles.cardDate}>
                          {item.date
                            ? moment(item?.created_at).format("DD-MM-YYYY - hh:mm A")
                            : "Date not available"}
                        </Text>
                      </View>
                      <TouchableOpacity onPress={() => openPDF(item.pdf)}>
                        <Ionicons name="eye-outline" size={28}  color={COLORS.primary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
              />
            )}
          </View>

          {/* Modal */}
          <Modal visible={modalVisible} animationType="slide">
            <PrescriptionSheet onClose={() => {
              setModalVisible(false);
              getPrescriptionList(); // Refresh list after adding new prescription
            }} data={data}/>
          </Modal>
        </View>
      </View>
    </>
  );
};

type BottomSheetProps = {
  onClose:any,
  data:Appointments
}
const PrescriptionSheet = ({ onClose,data }:BottomSheetProps) => {
  const [medicines, setMedicines] = useState([
    {
      name: "",
      dosage: "",
      time: "",
      day: "After Meal",
      duration: "",
      instruction: "",
    },
  ]);
  
  const {appointment,patient,doctor} = JSON.parse(data)
  // Convert string params to numbers if needed
  const appointmentId = Number(appointment?.appointments_id);
  const doctorId = Number(doctor?.id);
  const patientId = Number(patient?.id);

  const [allergy, setAllergy] = useState("");
  const [labTest, setLabTest] = useState("");
  const [nextVisit, setNextVisit] = useState("");
  const [nextVisitType, setNextVisitType] = useState("Days");
  const [advice, setAdvice] = useState("");
  const [medicineDropdownOpen, setMedicineDropdownOpen] = useState([]);

  const [medicineList, setMedicineList] = useState([]);
  const [loading, setLoading] = React.useState(false);
  const [allergyDropdownOpen, setAllergyDropdownOpen] = useState(false);
 const [allergyList, setAllergyList] = useState([]);

 
 useEffect(() => {
  fetchMedicines();
  fetchAllergy();
}, []);


 const handleSave = async () => {
  try {
    const formattedMedicines = medicines.map((med) => ({
      medicine: med.name, // already storing medicine ID from dropdown
      dosage_per_day: med.dosage.split("-").filter((d) => d !== "0").length,
      dosage: med.dosage,
      day: parseInt(med.duration) || 0,
      time: 0,
      comment: med.instruction || "",
    }));

    const payload = {
      patients_patient_id: patientId,
      appointment_id: appointmentId,
      test: labTest,
      advice: advice,
      allergy_id: Array.isArray(allergy) ? allergy : [allergy],
      next_visit_qty: nextVisit,
      next_visit_time: nextVisitType,
      medicine: formattedMedicines,
    };


    const result = await apiCall.addPrescription(payload);
   

    if (result?.status) {
      Alert.alert("Success", "Prescription saved successfully");
      onClose();
    } else {
      Alert.alert("Error", result?.message || "Failed to save prescription");
    }
  } catch (error) {
    console.log("Save error:", error);
    Alert.alert("Error", "Something went wrong");
  }
};


 
  // console.log("Dashboard Stats:", stats);
 const fetchMedicines = async () => {
  setLoading(true);
  try {
    const result = await apiCall.getMedicine();
    if (result?.status) {
      const formatted = result.data.medicines.map((item) => ({
        label: item.name,
        value: item.id, // Or use item.id if needed
      }));
      setMedicineList(formatted);
    } else {
      console.log("Error fetching Medicines:", result.message);
    }
  } catch (error) {
    console.log("API error:", error);
  } finally {
    setLoading(false);
  }
};

const fetchAllergy = async () => {
  setLoading(true);
  try {
    const result = await apiCall.getAllergy();
    console.log("Allergy---------", result);
    if (result?.status) {
      const formatted = result?.data?.allergy?.map((item) => ({
        label: item.name,
        value: item.id, // Or use item.id
      }));
      setAllergyList(formatted);
    } else {
      console.log("Error fetching Allergy:", result.message);
    }
  } catch (error) {
    console.log("API error:", error);
  } finally {
    setLoading(false);
  }
};



  const addRow = () => {
    setMedicines([
      ...medicines,
      {
        name: "",
        dosage: "",
        time: " ",
        day: "After Meal",
        duration: "",
        instruction: "",
      },
    ]);
  };

  const removeRow = (index) => {
    const updated = [...medicines];
    updated.splice(index, 1);
    setMedicines(updated);
  };

  const updateField = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

 

  return (
    <ScrollView style={styles.sheetContainer} nestedScrollEnabled={true}>
      {/* Modal Header */}
      <View style={styles.modalHeader}>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="arrow-back" size={24}  color={COLORS.primary}/>
        </TouchableOpacity>
        <Text style={styles.modalTitle}>New Prescription</Text>
        <View style={{ width: 24 }} />
      </View>

      <TouchableOpacity onPress={addRow} style={styles.addBtn}>
        <Text style={styles.addBtnText}>＋ Add Medicine</Text>
      </TouchableOpacity>

      {medicines.map((item, index) => (
        <View key={index} style={styles.medicineBlock}>

<DropDownPicker
  searchable={true}
  open={medicineDropdownOpen[index] || false}
  setOpen={(open) => {
    const updated = [...medicineDropdownOpen];
    updated[index] = open;
    setMedicineDropdownOpen(updated);

    // 👇 When dropdown closes, dismiss keyboard
    if (!open) {
      Keyboard.dismiss();
    }
  }}
  items={medicineList}
  value={item.name}
  setValue={(callback) => {
    const updated = [...medicines];
    const newValue = callback(item.name);
    updated[index].name = newValue;
    setMedicines(updated);
  }}
  searchTextInputProps={{
    onSubmitEditing: () => Keyboard.dismiss(), // dismiss on enter
    blurOnSubmit: true, // also ensures blur
  }}
  searchTextInputStyle={{
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 4,
    height: 50,
  }}
  searchContainerStyle={{
    borderBottomWidth: 0,
  }}
  itemSeparatorStyle={{
    borderBottomWidth: 0,
  }}
  placeholder="Select Medicine"
  dropDownContainerStyle={{
    borderWidth: 1,
    borderColor: "#D1D5DB",
    elevation: 1,
  }}
  style={{
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  }}
  zIndex={1000 - index}
/>



          <TextInput
            style={styles.input}
            placeholder="Dosage (e.g. 1)"
            value={item.time}
            onChangeText={(text) => updateField(index, "time", text)}
          />
          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Picker
                selectedValue={item.dosage}
                onValueChange={(value) => updateField(index, "dosage", value)}
                style={styles.picker}
              >
                <Picker.Item label="1-0-0" value="1-0-0" />
                <Picker.Item label="0-1-0" value="0-1-0" />
                <Picker.Item label="1-1-0" value="1-1-0" />
                <Picker.Item label="0-1-1" value="0-1-1" />
                <Picker.Item label="1-1-1" value="1-1-1" />
                <Picker.Item label="SOS" value="SOS" />
              </Picker>
            </View>
            <View style={styles.halfInput}>
              <Picker
                selectedValue={item.day}
                onValueChange={(value) => updateField(index, "day", value)}
                style={styles.picker}
              >
                <Picker.Item label="After Meal" value="After Meal" />
                <Picker.Item label="Before Meal" value="Before Meal" />
                <Picker.Item label="Anytime" value="Anytime" />
              </Picker>
            </View>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Duration (e.g., 5 days)"
            value={item.duration}
            onChangeText={(text) => updateField(index, "duration", text)}
          />
          <View style={styles.instructionRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Instruction"
              value={item.instruction}
              onChangeText={(text) => updateField(index, "instruction", text)}
            />
            {medicines.length > 1 && (
              <TouchableOpacity
                onPress={() => removeRow(index)}
                style={styles.deleteBtn}
              >
                <Trash2 size={30} color="#dc2626" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

     <DropDownPicker
   
     searchable={true}
  open={allergyDropdownOpen}
  setOpen={setAllergyDropdownOpen}
  items={allergyList}
  value={allergy}
  setValue={setAllergy}
       searchTextInputStyle={{
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 4,
    height: 50,
  }}
  searchContainerStyle={{
    borderBottomWidth: 0,   // 👈 removes that bottom border
  }}
  itemSeparatorStyle={{
    borderBottomWidth: 0,
  }}
  placeholder="Select Medicine"
  dropDownContainerStyle={{
    borderWidth: 1,
    borderColor: "#D1D5DB",
    elevation: 1,
  }}
  style={{
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  }}
  zIndex={1000}
/>
      <TextInput
        style={styles.input}
        placeholder="Lab Test"
        value={labTest}
        onChangeText={setLabTest}
        multiline
      />
      <View style={styles.row}>
        <TextInput
          style={styles.halfInput}
          placeholder="Next Visit (e.g. 1)"
          value={nextVisit}
          onChangeText={setNextVisit}
          keyboardType="numeric"
        />
        <Picker
          style={styles.halfInput}
          selectedValue={nextVisitType}
          onValueChange={setNextVisitType}
        >
          <Picker.Item label="Days" value="Days" />
          <Picker.Item label="Weeks" value="Weeks" />
          <Picker.Item label="Months" value="Months" />
        </Picker>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Advice"
        value={advice}
        onChangeText={setAdvice}
        multiline
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.cancelButton]}
          onPress={onClose}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.saveButton]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fb",
  },
  closeButton: {
    backgroundColor: "#fff", // Soft gray background
    padding: 15,
    borderRadius: 100,

    marginTop: 4,
    position:'absolute',

    right:7,
    top:-65,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    // backgroundColor: "#3D56F0",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  refreshIcon: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: "#EEF2FF",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "white",
    opacity: 0.8,
  },
  listContent: {
    padding: 16,
    paddingBottom: responsiveHeight(10),
    // height:responsiveHeight(50)
    // flex:1,
  },
  prescriptionCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  cardDate: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  medicineInfo: {
    marginTop: 8,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  medicineDetails: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  fab: {
    position: "absolute",
   
    right:0,
    backgroundColor: "seagreen",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    zIndex: 999,
  },
  // Styles for PrescriptionSheet
  sheetContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "white",
    borderBottomStartRadius: 16,
    borderBottomEndRadius: 16,
  },
  modalHeader: {
    flexDirection: "row",
    // justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    zIndex: 1000,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
    marginLeft:20,
   
  },
  addBtn: {
    backgroundColor: "#EEF2FF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  addBtnText: {
    color: COLORS.primary,
    fontWeight: "600",
  },
  medicineBlock: {
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    elevation: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 18,
    marginBottom: 10,
    backgroundColor: "white",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  halfInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    overflow: "hidden",
    marginRight: 8,
  },
  picker: {
    height: 50,
    width: "100%",
  },
  deleteBtn: {
    marginLeft: 8,
    padding: 8,
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  cancelButtonText: {
    color: "#4B5563",
    fontWeight: "600",
    fontSize: 16,
  },
  listContainer: {
    // flex: 1, // <-- This is critical for FlatList to expand
    height: responsiveHeight(80),
    paddingBottom:responsiveHeight(10),
  },
});

export default Prescription;
