import { apiCall } from "@/api/services/api";
import { Appointments } from "@/types";
import { VitalReportTypes } from "@/types/vitalsTypes";
import { X } from "lucide-react-native";
import React, { memo, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { responsiveHeight } from "react-native-responsive-dimensions";

const screenWidth = Dimensions.get("window").width;

type Props = {
  data: Appointments;
  onClose:any;
};

const Vitals = ({ data ,onClose}: Props) => {
  const [loading, setLoading] = useState(false);
  const [vitalList, setVitalList] = useState<VitalReportTypes | null>(null);
  console.log("data---------------", data?.patient?.id);
  // const appointmentData = JSON.parse(data)
  const appointmentData = useMemo(() => {
    try {
      return typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      console.warn("Failed to parse appointment data:", e);
      return null;
    }
  }, [data]);

  const appointmentId = appointmentData?.patient?.id;
  useEffect(() => {
    if (appointmentId) {
      getVitals(appointmentId);
    }
  }, [appointmentId]);

  const getVitals = async (id: number) => {
    setLoading(true);
    try {
      const result = await apiCall.getVitals(id);
      // console.log("result-------------vitals",result)
      if (result?.status) {
        setVitalList(result.data);
      } else {
        console.log("Failed to fetch vitals:", result?.message);
      }
    } catch (error) {
      console.log("API error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity
      style={styles.closeButton}
      onPress={onClose}
    >
      <X size={20} color="gray" />
    </TouchableOpacity>
    <View style={styles.maincard}>
      <Text style={styles.sheetTitle}>Patient Vitals</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : vitalList?.report.length === 0 ? (
        <Text>No vitals data available.</Text>
      ) : (
        <FlatList
          data={vitalList?.report[0]?.parameters}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={styles.vitalCard}>
              <Image source={{ uri: item.icon }} style={styles.vitalIcon} />
              <Text style={styles.vitalLabel}>{item.name}</Text>
              <Text style={styles.vitalValue}>{item.value}</Text>
            </View>
          )}
        />
      )}
    </View>
    </>
  );
};

export default memo(Vitals);

const styles = StyleSheet.create({
  maincard: {
    marginBottom: 10,
    // height:responsiveHeight(70),
    paddingBottom: responsiveHeight(6),
  },
  closeButton: {
    backgroundColor: "#fff", // Soft gray background
    padding: 15,
    borderRadius: 100,
    marginRight: 6,
    marginTop: 4,
    position:'absolute',

    right:0,
    top:-65,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  
  vitalCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 10,
    margin: 8,
    elevation:1,
    maxWidth: (screenWidth - 64) / 2,
    flex: 1,
    alignItems: "center",
  },
  vitalIcon: {
    height: 60,
    width: 60,
    resizeMode: "contain",
    marginBottom: 12,
    color: "#0077c2",
  },
  vitalLabel: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 6,
    color: "#333",
  },
  vitalValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0077c2", // Soft blue or change as needed
  },
});
