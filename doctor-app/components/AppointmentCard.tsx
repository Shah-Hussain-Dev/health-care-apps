import { IMAGES } from "@/assets";
import { COLORS } from "@/styles/styles";
import { Appointments } from "@/types";
import { router } from "expo-router";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Clock,
  Circle as XCircle
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  item: Appointments;
};

export function AppointmentCard({ item }: Props) {
  const [isJoinEnabled, setIsJoinEnabled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      checkJoinEligibility();
    }, 60000); // Check every minute

    checkJoinEligibility(); // Initial check

    return () => clearInterval(interval);
  }, []);

  const checkJoinEligibility = () => {
    const today = new Date();
    const appointmentDateStr = item?.appointment?.appointment_date;
    const appointmentTimeStr = item?.appointment?.appointment_time;
    const durationStr = item?.appointment?.per_patient_time || "00:15:00";

    if (!appointmentDateStr || !appointmentTimeStr) return;

    const [timePart, period] = appointmentTimeStr.split(" ");
    const [hourStr, minuteStr] = timePart.split(":");
    let hour = parseInt(hourStr);
    const minute = parseInt(minuteStr);

    if (period.toLowerCase() === "pm" && hour !== 12) hour += 12;
    if (period.toLowerCase() === "am" && hour === 12) hour = 0;

    const appointmentDateTime = new Date(appointmentDateStr);
    appointmentDateTime.setHours(hour, minute, 0, 0);

    const [h, m, s] = durationStr.split(":").map(Number);
    const endTime = new Date(appointmentDateTime.getTime() + h * 3600000 + m * 60000 + s * 1000);

    const now = new Date();

    const isSameDate =
      now.getFullYear() === appointmentDateTime.getFullYear() &&
      now.getMonth() === appointmentDateTime.getMonth() &&
      now.getDate() === appointmentDateTime.getDate();

    if (isSameDate && now >= appointmentDateTime && now <= endTime) {
      setIsJoinEnabled(true);
    } else {
      setIsJoinEnabled(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return { color: "#2563EB", bgColor: "#EBF8FF" };
      case "complete":
        return { color: "#059669", bgColor: "#ECFDF5" };
      case "cancelled":
        return { color: "#DC2626", bgColor: "#FEF2F2" };
      case "missed":
        return { color: "#D97706", bgColor: "#FFFBEB" };
      default:
        return { color: "#6B7280", bgColor: "#F3F4F6" };
    }
  };

  const getStatusIcon = (status: string) => {
    const colorMap = getStatusColor(status.toLowerCase());
    switch (status.toLowerCase()) {
      case "upcoming":
        return <Calendar color={colorMap.color} size={16} />;
      case "complete":
        return <CheckCircle color={colorMap.color} size={16} />;
      case "cancelled":
        return <XCircle color={colorMap.color} size={16} />;
      case "missed":
        return <AlertCircle color={colorMap.color} size={16} />;
      default:
        return <Calendar color={colorMap.color} size={16} />;
    }
  };

  const statusColor = getStatusColor(item?.appointment?.appointment_status);

  const handleJoinCall = () => {
    // if (isJoinEnabled) {
    //   router.push({
    //     pathname: "/videoCall",
    //     params: { data: JSON.stringify(item) },
    //   });
    // }
    router.push({
      pathname: "/videoCall",
      params: { data: JSON.stringify(item) },
    });
  };

  
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftProfile}>
          <Image
            source={
              item?.patient?.img_url
                ? { uri: item.patient.img_url }
                : IMAGES.patientProfile
            }
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.rightInfo}>
          <Text style={styles.name}>{item?.patient?.name ?? "Unknown"}</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
            <Text style={styles.ageText}>{item?.patient?.age !== undefined ? `${item.patient.age}Y` : "Unknown"}</Text>
            <Text style={styles.separator}>•</Text>
          <Text style={styles.genderText}>
  {item?.patient?.gender
    ? item.patient.gender.toLowerCase() === "male"
      ? "Male"
      : item.patient.gender.toLowerCase() === "female"
        ? "Female"
        : "Unknown"
    : "Unknown"}
</Text>
        </View>
        </View>
        <View style={styles.statusBadge}>
          {getStatusIcon(item?.appointment?.appointment_status)}
          <Text style={styles.statusText}>
            {item?.appointment?.appointment_status ?? "N/A"}
          </Text>
        </View>
      </View>

      <View style={styles.dateTimeBox}>
        <Calendar size={16} color={COLORS.primary} />
        <Text style={styles.dateText}>
          {item?.appointment?.appointment_date
            ? new Date(item?.appointment?.appointment_date).toLocaleDateString()
            : "-"}
        </Text>
        <Text style={styles.separator}>•</Text>
        <Clock size={16} color={COLORS.primary} />
        <Text style={styles.dateText}>
          {item?.appointment?.appointment_time ?? "-"}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.joinButton,
          { backgroundColor: isJoinEnabled ? COLORS.primary : COLORS.primary,opacity: isJoinEnabled ? 1:0.5 },
        ]}
        onPress={handleJoinCall}
        disabled={!isJoinEnabled}
      >
        <Text style={styles.joinButtonText}>
          {isJoinEnabled ? "Join Now" : "Join Call"}
        </Text>
      </TouchableOpacity>
    
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  genderText: {
    fontSize: 12,
    color: "#6B7280",
    fontFamily: "Inter-Regular",
  },
  ageText: {
    fontSize: 12,
    color: "#6B7280",
    fontFamily: "Inter-Regular",  
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  leftProfile: {
    marginRight: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 24,
   
  },
  rightInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginLeft: "auto",
    gap: 6,
    marginBottom:20
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    
  },
  dateTimeBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  dateText: {
    fontSize: 14,
    color: "#374151",
  },
  separator: {
    fontSize: 14,
    color:COLORS.primary,
  },
  joinButton: {
    borderRadius: 50,
    paddingVertical: 12,
    alignItems: "center",
  },
  joinButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
