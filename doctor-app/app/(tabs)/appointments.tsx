import { apiCall } from "@/api/services/api";
import { COLORS } from "@/styles/styles";
import { Appointments } from "@/types";
import { ShimmerPlaceholder } from "@/utils/loader";
import { isTablet } from "@/utils/utils";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CalendarX, Search } from "lucide-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppointmentCard } from "../../components/AppointmentCard";

const statusOptions = [

  { label: "All", value: "all" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "complete" },
  // { label: 'Cancelled', value: 'cancelled' },
  { label: "Missed", value: "missed" },
];

export default function AppointmentsScreen() {
  const { filterName } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState<Appointments[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<
    Appointments[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState(filterName);
  const [refreshing, setRefreshing] = useState(false);
 
  // Pagination states
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Prevent duplicate API calls
  const loadingRef = useRef(false);

  console.log("filterName-----------",filterName)
useFocusEffect(
  useCallback(() => {
    if (filterName !== undefined) {
      setFilter(filterName);
    } else {
      setFilter("all");
    }
 
  }, [filterName])
);

  useEffect(() => {
    fetchAppointments(1, true);
  }, [filter]);

  const fetchAppointments = async (pageNum = 1, reset = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;

    if (reset) {
      setLoading(true);
      setAppointments([]);
      setFilteredAppointments([]);
      setHasMore(true);
    } else if (pageNum === 1) {
      setLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const result = await apiCall.getAppointmentList(
        pageNum,
        10,
        filter
      );

      if (result?.status) {
        const fetched = result.data?.appointments || [];

        // Flatten + sort
        const flattenedList = fetched.map((item: any) => ({
          appointment: item.appointment,
          patient: item.patient,
          doctor: item.doctor,
          appointmentDateTime: new Date(
            `${item.appointment.appointment_date}T${item.appointment.appointment_time}`
          ),
        }));

        const sortedList = flattenedList
          .sort(
            (a, b) =>
              a.appointmentDateTime.getTime() - b.appointmentDateTime.getTime()
          )
          .map(({ appointment, patient, doctor }) => ({
            appointment,
            patient,
            doctor,
          }));

        const newList =
          pageNum === 1 ? sortedList : [...appointments, ...sortedList];

        setAppointments(newList);
        setFilteredAppointments(newList);

        // Update pagination
        setPage(result.data.pagination.current_page || 1);
        setLastPage(result.data.pagination.last_page || 1);

        if (
          !fetched.length ||
          result.data.pagination.current_page >=
            result.data.pagination.last_page
        ) {
          setHasMore(false);
        }
      }
    } catch (err) {
      console.log("Error fetching appointments", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setIsLoadingMore(false);
      loadingRef.current = false;
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredAppointments(appointments);
      return;
    }
    const filtered = appointments.filter((item) =>
      item?.patient?.name?.toLowerCase().includes(query.trim().toLowerCase())
    );
    setFilteredAppointments(filtered);
  };

  const handleStatusFilter = (status: string) => {
    setFilter(status);
    setPage(1);
  };

  const onRefresh = () => {
    setPage(1);
    fetchAppointments(1, true);
  };

  const loadMore = () => {
    if (!isLoadingMore && hasMore && page < lastPage) {
      fetchAppointments(page + 1);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.title}>Patient Appointments</Text>
        <Text style={styles.subtitle}>Manage your consultations</Text>
      </View>

      {/* Search + Filter */}
      <View style={styles.searchFilterWrapper}>
        <View style={styles.searchBar}>
          <Search color="#9CA3AF" size={18} style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search patients..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>

        <View style={styles.statusFilterContainer}>
          {statusOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.statusPill,
                filter?.toLowerCase() === option.value?.toLowerCase() &&
                  styles.activePill,
              ]}
              onPress={() => handleStatusFilter(option.value)}
            >
              <Text
                style={[
                  styles.pillText,
                  filter === option.value && styles.activePillText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Appointment List */}
      {loading ? (
        [...Array(6)].map((_, index) => (
          <View style={styles.card} key={index}>
            <View style={styles.patientRow}>
              <ShimmerPlaceholder style={styles.avatarShimmer} />
              <View style={styles.patientInfo}>
                <ShimmerPlaceholder style={styles.nameShimmer} />
                <ShimmerPlaceholder style={styles.detailShimmer} />
              </View>
              <ShimmerPlaceholder style={styles.statusShimmer} />
            </View>
            <ShimmerPlaceholder style={styles.datetimeShimmer} />
            <ShimmerPlaceholder style={styles.buttonShimmer} />
          </View>
        ))
      ) : (
        <FlatList
          data={filteredAppointments}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <AppointmentCard item={item} />}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: Platform.OS === "ios" ? 120 : 100,
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isLoadingMore ? (
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              {/* Icon / Illustration */}
              <View style={styles.emptyIconWrapper}>
                <CalendarX size={48} color="red" strokeWidth={1.5} />
              </View>

              {/* Title */}
              <Text style={styles.emptyTitle}>No Appointments</Text>

              {/* Subtitle */}
              <Text style={styles.emptySubtitle}>
                Looks like you don’t have any {filter !== "all" ? filter : ""}{" "}
                appointments yet.
              </Text>

              {/* Optional Refresh Button */}
              <TouchableOpacity style={styles.retryButton} onPress={onRefresh}>
                <Text style={styles.retryText}>Refresh</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    marginTop:0,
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
  },
  searchFilterWrapper: {
    paddingHorizontal: 15,
    paddingTop: 20,
    // backgroundColor: '#FFFFFF',
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 50,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
  },

  searchInput: {
    flex: 1,
    fontSize: responsiveFontSize(isTablet ? 1.5 : 2),
    fontFamily: "Inter-Regular",
    color: "#374151",
  },
  statusFilterContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal:6,
    paddingVertical:6,
    borderRadius: 999,
    marginBottom: 14,
    gap:5,
    // justifyContent: "space-between",
    elevation: 2,
  },
  statusPill: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 999,
    // marginHorizontal: 4,
  },
  activePill: {
    backgroundColor: COLORS.primary,
  },
  pillText: {
    fontSize: responsiveFontSize(isTablet ? 1.2 : 1.6),
    fontFamily: "Inter-Medium",
    color: "#6B7280",
  },
  activePillText: {
    color: "#FFFFFF",
  },

  filterContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#FFFFFF",
    minHeight: 48,
    marginTop: 8,
    marginVertical: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },

  filterButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },

  filterButtonText: {
    fontSize: responsiveFontSize(isTablet ? 1.2 : 1.7),
    fontFamily: "Inter-Medium",
    color: "#6B7280",
  },

  appointmentsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  appointmentsContent: {
    flexGrow: 1,
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: "#374151",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#9CA3AF",
    textAlign: "center",
  },
  patientRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarShimmer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  patientInfo: {
    flex: 1,
  },
  nameShimmer: {
    width: 150,
    height: 18,
    marginBottom: 4,
    borderRadius: 4,
  },
  detailShimmer: {
    width: 100,
    height: 14,
    borderRadius: 4,
  },
  statusShimmer: {
    width: 80,
    height: 24,
    borderRadius: 12,
  },
  datetimeShimmer: {
    width: "100%",
    height: 16,
    borderRadius: 4,
    marginBottom: 16,
  },
  buttonShimmer: {
    width: "100%",
    height: 40,
    borderRadius: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

  emptyIconWrapper: {
    backgroundColor: "#F1F5F9",
    borderRadius: 50,
    padding: 20,
    marginBottom: 16,
  },

  emptyIcon: {
    fontSize: 32,
  },

  emptyTitle: {
    fontSize: 20,
    fontFamily: "Inter-SemiBold",
    color: "#1E293B",
    marginBottom: 8,
    textAlign: "center",
  },

  emptySubtitle: {
    fontSize: 15,
    fontFamily: "Inter-Regular",
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginTop: 10,
  },

  retryText: {
    color: "#FFF",
    fontFamily: "Inter-Medium",
    fontSize: 14,
  },
});
