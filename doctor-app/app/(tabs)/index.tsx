import { apiCall } from "@/api/services/api";
import { STATS } from "@/assets";
import TodaySlots from "@/components/TodaySlots";
import { logout } from "@/store/authSlice";
import { COLORS } from "@/styles/styles";
import { Appointments, Stats } from "@/types";
import { clearAuth } from "@/utils/storage";
import { isTablet } from "@/utils/utils";
import { useNavigation } from "@react-navigation/native";
import { router, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LogOut as LogoutIcon } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { responsiveHeight } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppDispatch } from "@/hooks/useAppDispatch";
import { fetchProfile } from "@/store/profileSlice";
import { shimmerColors, ShimmerPlaceholder } from "@/utils/loader";
import { LinearGradient } from "expo-linear-gradient";
import { useSelector } from "react-redux";
import { DashboardCard } from "../../components/DashboardCard";
import { TodayEngagement } from "../../components/TodayEngagement";
import { RootState } from "../../store";

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = React.useState(false);
  const [stats, setStats] = React.useState<Stats | null>(null);
  // const [doctor, setDoctor] = React.useState<LoginProfile | null>(null);
  // const [profile, setProfile] = React.useState<Profile | null>(null);
  const { data: profile, loading:profileLoading } = useSelector((state: RootState) => state.profile);

 const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const [appointmentsLoading, setAppointmentsLoading] = React.useState(false);
  const [appointments, setAppointments] = useState<Appointments[]>([]);

  const onRefresh = async () => {
    setRefreshing(true);
    await getDashboardData();
    await getAppointmentList();
    // await getProfile();
    setRefreshing(false);
  };
  
   // Fetch profile when screen focuses
   useEffect(() => {
      dispatch(fetchProfile());
    }, [dispatch])
    
  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            const result = await apiCall.logout(); // ⬅️ Call the logout API
            if (result?.status) {
              dispatch(logout()); // ⬅️ Reset doctor info
              clearAuth();
              navigation.reset({
                index: 0,
                routes: [{ name: "login" }],
              });
              // console.log( "Logged out successfully");
              // Alert.alert("Success", "You have been logged out successfully.");
            }
               if (result?.expired) {
              dispatch(logout()); // ⬅️ Reset doctor info
              clearAuth();
              navigation.reset({
                index: 0,
                routes: [{ name: "login" }],
              });
              // Toast.show({ 
              //       type: "error", 
              //       text1: result?.message || "Session expired" , 
                    
              //     });
              
            }
          } catch (error) {
            console.log("Logout error:", error);
            Alert.alert("Error", "Something went wrong during logout");
          }
        },
      },
    ]);
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  // console.log("Dashboard Stats:", stats);
  const getDashboardData = async () => {
    setLoading(true);
    try {
      const result = await apiCall.getDashboardData();
      if (result?.status) {
        setStats(result?.data?.appointments);
      } else {
      
        console.log("Error fetching dashboard", result.message);
      }
    } catch (error) {
      console.log("Error fetching dashboard", error);
    } finally {
      setLoading(false);
    }
  };



  useFocusEffect(
    React.useCallback(() => {
      getAppointmentList();
    }, [])
  );

  const getAppointmentList = async () => {
    setAppointmentsLoading(true);
    try {
      const result = await apiCall.getAppointmentList();

      if (result?.status && result?.data?.appointments?.length > 0) {
        const filteredByStatus = result.data.appointments.filter(
          (item: Appointments) => {
            const status = item?.appointment?.appointment_status?.toLowerCase();
            return status === "upcoming";
          }
        );

        const sortedByDate = filteredByStatus.sort(
          (a: Appointments, b: Appointments) => {
            const dateA = new Date(a.appointment.appointment_date).getTime();
            const dateB = new Date(b.appointment.appointment_date).getTime();
            return dateA - dateB; // ascending
          }
        );

        const limitedData = sortedByDate.slice(0, 5);

        const mappedData = limitedData.map((item: Appointments) => ({
          appointment: item.appointment,
          patient: item.patient,
          doctor: item.doctor,
        }));

        setAppointments(mappedData);
      }
    } catch (error) {
      console.log("Error fetching appointments", error);
    } finally {
      setAppointmentsLoading(false);
    }
  };

  const statsCards = [
    {
      title: "Upcoming",
      count: stats?.upcoming || 0,
      icon: STATS.upcomingCall,
      color: "#2563EB",
      filter:"upcoming",
      bgColor:
        "linear-gradient(124deg,rgba(224, 244, 254, 1) 40%, rgba(185, 235, 254, 1) 100%)",
    },
    {
      title: "Completed", 
      count: stats?.complete || 0,
      icon: STATS.completedCall,
      filter:"complete",
      color: "#059669",
      bgColor:
        "linear-gradient(124deg,rgba(228, 244, 211, 1) 40%, rgba(202, 234, 172, 1) 100%)",
      borderWidth: 1,
      borderColor: "#059669",
    },
    {
      title: "Missed",
      count: stats?.missed || 0,
      icon: STATS.missedCall,
      color: "#D97706",
      filter:"missed",
      bgColor:
        "linear-gradient(124deg,rgba(239, 237, 250, 1) 40%, rgba(224, 222, 246, 1) 100%);",
    },
  ];

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />

      {/* Fixed Top Header */}
      
       <LinearGradient
  colors={["#89CFF0", "#7F9CF5"]}
  style={[styles.topRowFixed, { paddingTop: insets.top + 20 }]}
>
  {loading ? (
    <View style={styles.profileRow}>
      {/* Profile Image Shimmer */}
      <ShimmerPlaceholder
        style={styles.profileImage}
        shimmerColors={shimmerColors}
     
      />
      
      {/* Name and Designation Shimmer */}
      <View style={styles.nameDesignation}>
        <ShimmerPlaceholder
          style={{
            width: 150,
            height: 24,
            marginBottom: 8,
            borderRadius: 4 
          }}
          shimmerColors={shimmerColors}
        
        />
        <ShimmerPlaceholder
          style={{
            width: 120,
            height: 18,
            borderRadius: 4 
          }}
          shimmerColors={shimmerColors}
        
        />
      </View>
    </View>
  ) : (
    <View style={styles.profileRow}>
      {profile?.user?.img_url ? (
        <Image
          source={{ uri: profile.user.img_url }}
          style={styles.profileImage}
        />
      ) : (
        <View style={[styles.profileImage, styles.imagePlaceholder]}/>
      )}
      <View style={styles.nameDesignation}>
        <Text style={styles.doctorName}>{profile?.user?.full_name}</Text>
        <Text style={styles.speciality}>
          {profile?.user?.designation}
        </Text>
      </View>
    </View>
  )}
  <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
    <LogoutIcon size={22} color="#EF4444" />
  </TouchableOpacity>
</LinearGradient>
    

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 100, // Push content below fixed header
            paddingBottom: Platform.OS === "ios" ? 120 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.statsWrapper}>
          <Text style={styles.statsTitle}>Appointment Stats</Text>
          <View style={styles.statsGrid}>
            {loading ? (
              <>
                {[1, 2, 3].map((_, index) => (
                  <ShimmerPlaceholder
                    key={index}
                    style={{
                      width: "30%",
                      height: 100,
                      borderRadius: 12,
                    }}
                    shimmerColors={shimmerColors} // Lighter white shades
                  />
                ))}
              </>
            ) : (
              statsCards.map((card, index) => (
                <DashboardCard key={index} {...card} />
              ))
            )}
          </View>
        </View>

        <TodayEngagement data={appointments} loading={appointmentsLoading} />
        <TodaySlots />

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("./appointments")}
            >
              <Text style={styles.actionButtonText}>View All Appointments</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.secondaryButton]}
              onPress={() => router.push("/schedules")}
            >
              <Text
                style={[styles.actionButtonText, styles.secondaryButtonText]}
              >
                Manage Schedule
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topRowFixed: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: "#e0f2fe",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    elevation: 1,
    paddingBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
   
  },

  doctorName: {
    fontSize: responsiveHeight(isTablet ? 2.5 : 2),
    fontFamily: "Inter-Bold",
    color: "#fff",
    // marginTop: 4,
  },
  speciality: {
    fontSize: responsiveHeight(isTablet ? 2 : 1.5),
    fontFamily: "Inter-Medium",
    color: "#fff",
  },
  logoutButton: {
    padding: 10,
    borderRadius: 50,
    marginTop: 10,
    backgroundColor: "#FEE2E2",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    // marginTop: 12,
  },
  statusIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 16,
  },

  quickActions: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  actionButtonText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#FFFFFF",
  },
  secondaryButtonText: {
    color: "#374151",
  },
  profileImage: {
    width: 70,
    height: 70,
    borderColor:'#fff',
    borderWidth: 1,
    borderRadius: 50,
    backgroundColor: "#E5E7EB",
  },
  imagePlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  nameDesignation: {
    justifyContent: "center",
  },
  statsWrapper: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 10,
    marginTop: isTablet ? 40 : 1,
  },
  statsTitle: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#1E293B",
    marginBottom: 12,
  },
});
