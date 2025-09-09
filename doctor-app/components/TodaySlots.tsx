import { apiCall } from "@/api/services/api";
import { COLORS } from "@/styles/styles";
import { shimmerColors, ShimmerPlaceholder } from "@/utils/loader";
import { useFocusEffect } from "expo-router";
import moment from "moment";
import React, { useState } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const TodaySlots = () => {
  const [loading, setLoading] = useState(false);
  const [slots, setSlots] = useState<Array<{ slots_time: string; status: boolean }>>([]);
  const [visibleSlots, setVisibleSlots] = useState<Array<{ slots_time: string; status: boolean }>>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      getDoctorSlots();
    }, [])
  );

  const getDoctorSlots = async () => {
    setLoading(true);
    try {
      const response = await apiCall.getDoctorSlots();
      if (response?.status) {
        const allSlots = response?.data?.slots || [];
        const now = moment();
        const twoHoursLater = moment().add(2, "hours");

        const filteredSlots = allSlots.filter((slot) => {
          const slotTime = moment(slot.slots_time, "hh:mm A");
          return slotTime.isBetween(now, twoHoursLater);
        });

        setSlots(allSlots);
        setVisibleSlots(filteredSlots);
      }
    } catch (error) {
      console.log("Error fetching doctor slots:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSlotCardStyle = (isBooked: boolean) => [
    styles.slotCard,
    isBooked && {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
  ];

  const getSlotTextStyle = (isBooked: boolean) => [
    styles.slotText,
    isBooked && { color: "#fff" },
  ];

  const displayedSlots = isExpanded ? slots : visibleSlots.slice(0, 6);

  if (slots?.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>Your Availability</Text>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>{moment().format("ddd, MMM D")}</Text>
        </View>
      </View>
      <Text style={styles.subHeading}>Available Slots:</Text>
      <View style={styles.slotGrid}>
        {loading ? (
     <>
            {[...Array(6)].map((_, index) => (
              <View key={index} style={[styles.slotCard,{height:35,paddingHorizontal:0, paddingVertical:0}]}>
                <ShimmerPlaceholder
                  style={{
                    width:"100%",
                    height:"100%",
                    borderRadius: 50,
                  }}
                  shimmerColors={shimmerColors}
                />
              </View>
            ))}
          </>
        ) : (
          displayedSlots.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={getSlotCardStyle(item.status)}
            >
              <Text style={getSlotTextStyle(item.status)}>
                {item?.slots_time}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </View>
      {slots.length > visibleSlots.length && (
        <TouchableOpacity
          onPress={() => setIsExpanded(!isExpanded)}
          style={styles.toggleBtn}
        >
          <Text style={styles.toggleText}>{isExpanded ? "Collapse" : "View All"}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TodaySlots;

const screenWidth = Dimensions.get("window").width;
const cardGap = 12;
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  heading: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  
  dateBox: {
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  dateText: {
    fontSize: 12,
    color: "#374151",
  },
  subHeading: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
    color: "#1F2937",
  },
  slotGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    // justifyContent:"space-between",
    gap:cardGap,
    
  },
  slotCard: {
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 50,
    backgroundColor: "#fff",
    borderColor: "#D1D5DB",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    width: (screenWidth - 80 - cardGap * 2) / 3,
    alignItems: "center",
    marginBottom: 5,
    
  },
  slotText: {
    fontSize: 12,
    color: "#111827",
  },
  toggleBtn: {
    marginTop: 12,
    alignSelf: "center",
  },
  toggleText: {
    color:COLORS.primary,
    fontSize: 14,
    fontWeight: "500",
  },
});
