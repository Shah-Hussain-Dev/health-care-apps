import { COLORS } from "@/styles/styles";
import { Appointments } from "@/types";
import { shimmerColors, ShimmerPlaceholder } from "@/utils/loader";
import {
  Calendar,
  CircleCheck as CheckCircle,
  Clock,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

interface TodayEngagementProps {
  data: Appointments[];
  loading?: boolean;
}

export function TodayEngagement({ data, loading = false }: TodayEngagementProps) {
  const [showVideoCall, setShowVideoCall] = useState(false);

  
  if (data?.length === 0 && !loading) {
    return null;
  }

 return (
    <View style={styles.container}>
      {loading ? (
        <ShimmerPlaceholder 
          style={{ width: 180, height: 20, marginBottom: 16 }}
          shimmerColors={shimmerColors}
        />
      ) : (
        <Text style={styles.title}>Upcoming Appointments</Text>
      )}
      
      <View style={styles.engagementList}>
        {loading ? (
          [...Array(3)].map((_, index) => (
            <View key={index} style={styles.engagementItem}>
              <View style={{ flex: 1 }}>
                {/* Patient Name Shimmer */}
                <View style={styles.patientName}>
                  <ShimmerPlaceholder 
                    style={{ width: 16, height: 16, borderRadius: 8 }}
                    shimmerColors={shimmerColors}
                  />
                  <ShimmerPlaceholder 
                    style={{ width: 120, height: 16, marginLeft: 6 }}
                    shimmerColors={shimmerColors}
                  />
                </View>
                
                {/* Time Shimmer */}
                <View style={[styles.timeContainer, { marginTop: 8 }]}>
                  <ShimmerPlaceholder 
                    style={{ width: 16, height: 16, borderRadius: 8 }}
                    shimmerColors={shimmerColors}
                  />
                  <ShimmerPlaceholder 
                    style={{ width: 80, height: 14, marginLeft: 6 }}
                    shimmerColors={shimmerColors}
                  />
                </View>
              </View>
              
              {/* Status Badge Shimmer */}
              <ShimmerPlaceholder 
                style={{ 
                  width: 80, 
                  height: 24, 
                  borderRadius: 50,
                  marginRight: 10
                }}
                shimmerColors={shimmerColors}
              />
            </View>
          ))
        ) : (
          data?.slice(0, 3)?.map((item, index) => (
            <View key={index} style={styles.engagementItem}>
              <View style={styles.patientInfo}>
                <View style={styles.patientName}>
                  <User color="#374151" size={16} />
                  <Text style={styles.patientText}>{item?.patient?.name}</Text>
                </View>
                <View style={styles.timeContainer}>
                  <Clock color="#6B7280" size={16} />
                  <Text style={styles.time}>
                    {item?.appointment?.appointment_time}
                  </Text>
                </View>
              </View>

              <View style={styles.actionContainer}>
                <View
                  style={[
                    styles.statusBadge,
                    item?.appointment?.appointment_status === "completed"
                      ? styles.completedBadge
                      : styles.upcomingBadge,
                  ]}
                >
                  {item?.appointment?.appointment_status === "completed" ? (
                    <CheckCircle color="#059669" size={12} />
                  ) : (
                    <Calendar color={COLORS.primary} size={12} />
                  )}
                  <Text
                    style={[
                      styles.statusText,
                      item?.appointment?.appointment_status === "completed"
                        ? styles.completedText
                        : styles.upcomingText,
                    ]}
                  >
                    {item?.appointment?.appointment_status}
                  </Text>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 16,
  },

  engagementList: {
    gap: 16,
  },
  engagementItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginRight: 10,
  },
  time: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    color: "#6B7280",
  },
  patientInfo: {
    flex: 1,
    marginLeft: 5,
  },
  patientName: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  patientText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#374151",
  },
  duration: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#9CA3AF",
  },
  actionContainer: {
    alignItems: "flex-end",
    marginRight: 10,
    gap: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#E0F4FE",
    paddingVertical: 4,
    borderRadius: 50,
  },
  completedBadge: {
    backgroundColor: "#ECFDF5",
  },
  upcomingBadge: {
    backgroundColor: "#EBF8FF",
  },
  statusText: {
    fontSize: 12,
    fontFamily: "Inter-SemiBold",
  },
  completedText: {
    color: "#059669",
  },
  upcomingText: {
    color: COLORS.primary,
  },
});
