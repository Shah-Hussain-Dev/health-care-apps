import { COLORS } from "@/styles/styles";
import { ShimmerPlaceholder } from "@/utils/loader";
import { isTablet } from "@/utils/utils";
import { StatusBar } from "expo-status-bar";
import { Calendar, Clock, Edit } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { apiCall } from "../../api/services/api";
import CustomTimePicker from "../../components/CustomTimePicker";
import { RootState } from "../../store";
import { setSchedules } from "../../store/scheduleSlice";
import { ApiSchedule, ScheduleDay } from "../../types";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function SchedulesScreen() {
  const insets = useSafeAreaInsets();

  const schedules = useSelector((state: RootState) => state.schedule.schedules);
  const dispatch = useDispatch();
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeField, setTimeField] = useState<
    null | "startTime" | "endTime" | "perPatientTime"
  >(null);
  // State for which days are selected and their times
  const [editDays, setEditDays] = React.useState<{
    [day: string]: {
      selected: boolean;
      start: string;
      end: string;
      id: number | null;
    };
  }>({});

  // Per patient time state for modal
  const [perPatientTime, setPerPatientTime] = React.useState("00:15:00");
  const [loading, setLoading] = React.useState(false);
  // No local editing for now, just display API data

  // Fetch schedules from API on mount
  React.useEffect(() => {
    fetchSchedules();
  }, [dispatch]);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const res = await apiCall.getScheduleList();
      if (res && res.data && Array.isArray(res.data.schedules)) {
        dispatch(setSchedules(res.data.schedules));
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setLoading(false);
    }
  };

  // Map API data to UI-friendly structure
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const uiSchedules = React.useMemo(() => {
    // Flatten all schedule_days from all schedules
    const result: any[] = [];
    schedules.forEach((schedule: ApiSchedule) => {
      schedule.schedule_days.forEach((day: ScheduleDay) => {
        result.push({
          id: day.id,
          dayOfWeek: daysOfWeek.indexOf(day.available_on),
          startTime: day.available_from.slice(0, 5),
          endTime: day.available_to.slice(0, 5),
          isAvailable: true, // API does not provide, so default to true
          breakStart: "12:00", // Not in API, placeholder
          breakEnd: "13:00", // Not in API, placeholder
          perPatientTime: schedule.per_patient_time
            ? schedule.per_patient_time.slice(0, 5)
            : "00:15",
        });
      });
    });
    return result;
  }, [schedules]);

  // Modal state for editing
  const [modalVisible, setModalVisible] = React.useState(false);
  // We'll edit the first schedule (or only schedule)
  const mainSchedule = schedules[0];
  // Build a map of day name to {start, end} for quick lookup
  const dayMap = React.useMemo(() => {
    const map: Record<
      string,
      { start: string; end: string; id: number | null }
    > = {};
    if (mainSchedule) {
      mainSchedule.schedule_days.forEach((d) => {
        map[d.available_on] = {
          start: d.available_from.slice(0, 5),
          end: d.available_to.slice(0, 5),
          id: d.id,
        };
      });
    }
    return map;
  }, [mainSchedule]);

  // When modal opens, initialize editDays and perPatientTime from mainSchedule
  React.useEffect(() => {
    if (modalVisible && mainSchedule) {
      const initial: typeof editDays = {};
      daysOfWeek.forEach((day) => {
        if (dayMap[day]) {
          initial[day] = {
            selected: true,
            start: dayMap[day].start,
            end: dayMap[day].end,
            id: dayMap[day].id,
          };
        } else {
          initial[day] = {
            selected: false,
            start: "09:00",
            end: "17:00",
            id: null,
          };
        }
      });
      setEditDays(initial);
      setPerPatientTime(mainSchedule.per_patient_time || "00:15:00");
    }
  }, [modalVisible, mainSchedule]);

  // Per patient time input validation
  const [perPatientError, setPerPatientError] = React.useState("");
  const validatePerPatientTime = (val: string) => {
    // Accept HH:MM or HH:MM:SS
    return /^\d{2}:\d{2}(:\d{2})?$/.test(val);
  };

  const handleDayToggle = (day: string) => {
    setEditDays((prev) => ({
      ...prev,
      [day]: { ...prev[day], selected: !prev[day].selected },
    }));
  };

  // State for time picker
  const [pickerVisible, setPickerVisible] = React.useState(false);
  // pickerDay: null means perPatientTime, otherwise a day string
  const [pickerDay, setPickerDay] = React.useState<string | null>(null);
  const [pickerField, setPickerField] = React.useState<
    "start" | "end" | "perPatientTime" | null
  >(null);
  const [pickerInitialTime, setPickerInitialTime] =
    React.useState<string>("09:00");

  const handleTimeChange = (
    day: string,
    field: "start" | "end",
    value: string
  ) => {
    setEditDays((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  // Open time picker for a specific day/field (not perPatientTime)
  const openTimePicker = (day: string, field: "start" | "end") => {
    setPickerDay(day);
    setPickerField(field);

    // Ensure editDays is properly initialized for this day
    if (!editDays[day]) {
      const defaultVal = field === "start" ? "09:00" : "17:00";
      setPickerInitialTime(defaultVal);
    } else {
      const val =
        editDays[day][field] || (field === "start" ? "09:00" : "17:00");
      setPickerInitialTime(val);
    }

    setPickerVisible(true);
  };

  // When time is picked
  const onTimePicked = (time: string) => {
    if (pickerDay && pickerField) {
      handleTimeChange(pickerDay, pickerField, time);
    }
    setPickerVisible(false);
    setPickerDay(null);
    setPickerField(null);
  };

  const handleUpdate = async () => {
    if (!mainSchedule) return;
    if (!validatePerPatientTime(perPatientTime)) {
      setPerPatientError("Please enter time in HH:MM or HH:MM:SS format");
      return;
    }

    // Validate each day's start & end time
    for (const day of daysOfWeek) {
      if (editDays[day]?.selected) {
        const start = editDays[day].start;
        const end = editDays[day].end;

        const toMinutes = (t: string) => {
          const [h, m] = t.split(":").map(Number);
          return h * 60 + m;
        };

        if (toMinutes(end) <= toMinutes(start)) {
          Alert.alert(
            "Invalid Time",
            `${day}: End time must be later than Start time`
          );
          return; // ⛔ stop update if invalid
        }
      }
    }

    setPerPatientError("");
    setLoading(true);
    // Build payload strictly matching the required format
    const schedule_days = daysOfWeek
      .filter((day) => editDays[day]?.selected)
      .map((day) => {
        // Always output times as HH:MM:SS
        const toTime = (t: string) => (t.length === 5 ? t + ":00" : t);
        return {
          id: editDays[day].id,
          available_on: day,
          available_from: toTime(editDays[day].start),
          available_to: toTime(editDays[day].end),
        };
      });
    const payload = {
      per_patient_time:
        perPatientTime.length === 5 ? perPatientTime + ":00" : perPatientTime,
      schedule_id: mainSchedule.id,
      schedule_days,
    };
    try {
      const res = await apiCall.updateSchedule(payload);
      if (res.status) {
        setModalVisible(false);
        Alert.alert("Success", res.message);
        fetchSchedules();
      }
    } catch (e: any) {
      Alert.alert(
        "Error",
        e?.response?.data?.message || "Failed to update schedule"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />

      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.title}>Schedule Management</Text>
        <Text style={styles.subtitle}>
          Set your availability and working hours
        </Text>
        <Text style={styles.subtitle}>
          Per Patient Time:
          <Text style={{ color: COLORS.primary, fontWeight: "bold" }}>
            {" "}
            {mainSchedule?.per_patient_time || "00:15:00"}
          </Text>
        </Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Edit color="#FFFFFF" size={20} />
          <Text style={styles.addButtonText}>Edit Schedule</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.schedulesList}
        contentContainerStyle={[
          styles.schedulesContent,
          { paddingBottom: Platform.OS === "ios" ? 120 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {loading // Shimmer effect placeholders
          ? Array.from({ length: 7 }).map((_, index) => (
              <View key={index} style={{ marginBottom: 16, width: "100%" }}>
                <ShimmerPlaceholder
                  style={{ height: 100, width: "100%", borderRadius: 12 }}
                  shimmerColors={["#f0f0f0", "#e0e0e0", "#f0f0f0"]}
                />
              </View>
            ))
          : uiSchedules
              ?.sort((a, b) => a.dayOfWeek - b.dayOfWeek)
              .map((schedule) => (
                <View key={schedule.id} style={styles.scheduleCard}>
                  <View style={styles.scheduleHeader}>
                    <View style={styles.dayInfo}>
                      <Calendar color={COLORS.primary} size={20} />
                      <Text style={styles.dayName}>
                        {DAYS[schedule.dayOfWeek]}
                      </Text>
                    </View>
                    {/* <Switch
                value={schedule.isAvailable}
                onValueChange={() => {}}
                trackColor={{ false: "#E5E7EB", true: "#86EFAC" }}
                thumbColor={schedule.isAvailable ? "#059669" : "#9CA3AF"}
              /> */}
                  </View>

                  {schedule.isAvailable && (
                    <View style={styles.scheduleDetails}>
                      <View style={styles.timeSlot}>
                        <Clock color="#6B7280" size={16} />
                        <Text style={styles.timeText}>
                          {schedule.startTime} - {schedule.endTime}
                        </Text>
                      </View>
                    </View>
                  )}

                  {!schedule.isAvailable && (
                    <Text style={styles.unavailableText}>
                      Not available on this day
                    </Text>
                  )}
                </View>
              ))}
      </ScrollView>

      {/* Edit Schedule Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1, justifyContent: "flex-end" }}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.bottomSheet}>
              <View style={styles.dragIndicator} />
              <Text style={styles.modalTitle}>Edit Schedule</Text>
              {/* Per Patient Time field */}
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.inputLabel}>Per Patient Time</Text>
                <TextInput
                  style={[
                    styles.input,
                    perPatientError ? { borderColor: "red" } : {},
                  ]}
                  value={perPatientTime}
                  onChangeText={(val) => {
                    // Remove all non-digits
                    let digits = val.replace(/\D/g, "");

                    // Ensure max 6 digits (HHMMSS)
                    if (digits.length > 6) digits = digits.slice(0, 6);

                    let formatted = "";
                    if (digits.length <= 2) {
                      formatted = digits;
                    } else if (digits.length <= 4) {
                      formatted = `${digits.slice(0, 2)}:${digits.slice(2)}`;
                    } else {
                      formatted = `${digits.slice(0, 2)}:${digits.slice(
                        2,
                        4
                      )}:${digits.slice(4)}`;
                    }

                    setPerPatientTime(formatted);
                  }}
                  placeholder="00:15:00"
                  keyboardType="numeric"
                  maxLength={8}
                />

                {perPatientError ? (
                  <Text style={{ color: "red", marginTop: 4 }}>
                    {perPatientError}
                  </Text>
                ) : null}
              </View>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ maxHeight: responsiveHeight(50) }}
              >
                {daysOfWeek?.map((day) => (
                  <View
                    key={day}
                    style={{
                      marginBottom: 16,
                      backgroundColor: "#F3F4F6",
                      paddingHorizontal: responsiveWidth(2.5),
                      paddingVertical: responsiveHeight(2.5),
                      borderRadius: 12,
                      elevation: 2,
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.08,
                      shadowRadius: 8,
                      width: "95%",
                      alignSelf: "center",
                    }}
                  >
                    <TouchableOpacity
                      style={[
                        styles.dayOption,
                        editDays[day]?.selected && styles.dayOptionActive,
                        {
                          flexDirection: "row",
                          alignItems: "center",
                          marginBottom: 4,
                        },
                      ]}
                      onPress={() => handleDayToggle(day)}
                    >
                      <Text
                        style={[
                          styles.dayOptionText,
                          editDays[day]?.selected && styles.dayOptionTextActive,
                          { fontSize: 16, marginRight: 8 },
                        ]}
                      >
                        {day}
                      </Text>
                      {editDays[day]?.selected && (
                        <Text style={{ color: "#059669", fontWeight: "bold" }}>
                          ✓
                        </Text>
                      )}
                    </TouchableOpacity>
                    {editDays[day]?.selected && (
                      <View
                        style={{
                          flexDirection: "row",
                          gap: 8,
                          marginBottom: responsiveHeight(1),
                        }}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={styles.inputLabel}>Start Time</Text>
                          <TouchableOpacity
                            style={styles.input}
                            onPress={() => openTimePicker(day, "start")}
                          >
                            <Text
                              style={{
                                fontSize: responsiveFontSize(
                                  isTablet ? 1 : 1.8
                                ),
                                color: "#374151",
                              }}
                            >
                              {editDays[day].start || "09:00"}
                            </Text>
                          </TouchableOpacity>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.inputLabel}>End Time</Text>
                          <TouchableOpacity
                            style={styles.input}
                            onPress={() => openTimePicker(day, "end")}
                          >
                            <Text
                              style={{
                                fontSize: responsiveFontSize(
                                  isTablet ? 1 : 1.8
                                ),
                                color: "#374151",
                              }}
                            >
                              {editDays[day].end || "17:00"}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </View>
                ))}
              </ScrollView>
              <View
                style={{
                  flexDirection: "row",
                  gap: 12,
                  backgroundColor: "#fff",
                  paddingVertical: responsiveHeight(isTablet ? 2 : 1),
                }}
              >
                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    styles.saveModalButton,
                    { backgroundColor: loading ? "#93C5FD" : COLORS.primary },
                  ]}
                  onPress={handleUpdate}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={[styles.saveModalButtonText]}>Update</Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    styles.cancelButton,
                    { backgroundColor: "#F3F4F6" },
                  ]}
                  onPress={() => setModalVisible(false)}
                  disabled={loading}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      {/* Custom Time Picker for time selection */}
      <CustomTimePicker
        visible={pickerVisible}
        initialTime={pickerInitialTime}
        onConfirm={onTimePicked}
        onCancel={() => setPickerVisible(false)}
      />
    </View>
  );
}

// Bottom sheet styles
const BOTTOM_SHEET_HEIGHT = responsiveHeight(50);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  title: {
    fontSize: responsiveFontSize(isTablet ? 2 : 2.5),
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#6B7280",
    marginBottom: 16,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  addButtonText: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    color: "#FFFFFF",
  },
  schedulesList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  schedulesContent: {
    flexGrow: 1,
  },
  scheduleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  scheduleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  dayInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dayName: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: COLORS.primary,
  },
  scheduleDetails: {
    gap: 12,
  },
  timeSlot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  timeText: {
    fontSize: 16,
    fontFamily: "Inter-Medium",
    color: "#374151",
  },
  breakSlot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingLeft: 24,
  },
  breakLabel: {
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#6B7280",
  },
  breakText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#9CA3AF",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#EBF8FF",
    borderRadius: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    color: COLORS.primary,
  },
  unavailableText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#9CA3AF",
    fontStyle: "italic",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
    alignItems: "stretch",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    margin: 20,
    width: "90%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 24,
    textAlign: "center",
  },
  modalForm: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: responsiveFontSize(isTablet ? 1 : 1.8),
    // fontFamily: "Inter-SemiBold",
    color: "#374151",
    marginBottom: responsiveHeight(1),
    marginTop: responsiveHeight(0.5),
    marginLeft: responsiveWidth(1),
  },
  daySelector: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  dayOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  dayOptionActive: {
    backgroundColor: "transparent",
    // borderWidth:1 ,
    // borderColor:"#2563EB",
    // borderStyle:"solid"
  },
  dayOptionText: {
    fontSize: responsiveFontSize(1.8),
    fontFamily: "Inter-Medium",
    color: "#374151",
  },
  dayOptionTextActive: {
    color: COLORS.primary,
  },
  timeInputs: {
    flexDirection: "row",
    gap: 12,
  },
  timeInput: {
    flex: 1,
    gap: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 16,
    // fontSize: responsiveFontSize(isTablet ? 1 : 1.8),
    fontFamily: "Inter-Regular",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    // alignItems:"center"
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: responsiveHeight(1),
  },
  modalButton: {
    // minHeight: 48,
    paddingVertical: responsiveHeight(isTablet ? 1 : 1.5),
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    // flex: 1, // Uncomment if you want full-width buttons in a row
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
  },
  saveModalButton: {
    backgroundColor: COLORS.primary,
  },
  cancelButtonText: {
    fontSize: responsiveFontSize(isTablet ? 1.5 : 2),
    fontFamily: "Inter-SemiBold",
    color: "#374151",
  },
  saveModalButtonText: {
    fontSize: responsiveFontSize(isTablet ? 1.5 : 2),
    fontFamily: "Inter-SemiBold",
    color: "#FFFFFF",
  },
  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: responsiveWidth(2),
    paddingVertical: responsiveHeight(2),
    width: "100%",
    minHeight: BOTTOM_SHEET_HEIGHT,
    maxHeight: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  dragIndicator: {
    width: 40,
    height: 5,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 12,
  },
});
