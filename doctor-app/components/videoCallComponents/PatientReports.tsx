import { apiCall } from "@/api/services/api";
import { IMAGES } from "@/assets";
import { COLORS } from "@/styles/styles";
import { Appointments } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { X } from "lucide-react-native";
import moment from "moment";
import { memo, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { responsiveHeight } from "react-native-responsive-dimensions";

type Props = {
  data: Appointments;
  onClose: any;
};

type ReportItem = {
  report_id: number;
  date: string;
  report: string;
  report_type: string;
};

type ReportCategory = {
  name: string;
  icon: string;
  result: ReportItem[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
};

const PatientReports = ({ data, onClose }: Props) => {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [reportList, setReportList] = useState<ReportCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [isShowReportItem, setIsShowReportItem] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportCategory | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getReportList();
  }, []);

  const patientData = useMemo(() => {
    try {
      return typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      console.warn("Failed to parse appointment data:", e);
      return null;
    }
  }, [data]);

  const getReportList = async () => {
    setLoading(true);
    try {
      const appointmentId = patientData?.patient?.id;
      const result = await apiCall.getReportList(appointmentId);
      if (result?.status) {
        setReportList(result?.data);
      } else {
        console.log("Error fetching prescriptions:", );
      }
    } catch (error) {
      console.log("API error:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreReports = async () => {
    if (!selectedReport || loadingMore) return;
    
    const nextPage = selectedReport.pagination.current_page + 1;
    if (nextPage > selectedReport.pagination.last_page) return;

    setLoadingMore(true);
    try {
      const appointmentId = patientData?.patient?.id;
      const result = await apiCall.getReportList(appointmentId);
      
      if (result?.status) {
        const updatedReportList = reportList.map(report => {
          if (report.name === selectedReport.name) {
            return {
              ...report,
              result: [...report.result, ...result.data.find((r: ReportCategory) => r.name === report.name)?.result || []],
              pagination: result.data.find((r: ReportCategory) => r.name === report.name)?.pagination || report.pagination
            };
          }
          return report;
        });

        setReportList(updatedReportList);
        setSelectedReport(updatedReportList.find(report => report.name === selectedReport.name) || null);
        setCurrentPage(nextPage);
      }
    } catch (error) {
      console.log("API error:", error);
    } finally {
      setLoadingMore(false);
    }
  };

  const openReport = (url: string) => {
    Linking.openURL(url).catch((err) =>
      console.error("Couldn't load page", err)
    );
  };

  const renderReportType = ({ item }: { item: ReportCategory }) => (
    <TouchableOpacity
      style={styles.reportTypeCard}
      onPress={() => {
        setIsShowReportItem(true);
        setSelectedReport(item);
      }}
    >
      <View style={styles.reportTypeContent}>
        <Image
          source={{ uri: item.icon }}
          style={styles.reportIcon}
          defaultSource={IMAGES.consultationDoctor}
        />
        <View style={styles.reportTypeTextContainer}>
          <Text style={styles.reportTypeText}>{item.name}</Text>
          <Text style={styles.reportCount}>
            {item.pagination.total} report{item.pagination.total !== 1 ? "s" : ""}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={25} color={COLORS.primary} />
      </View>
    </TouchableOpacity>
  );

  const renderReportItem = ({ item }: { item: ReportItem }) => (
    <TouchableOpacity
      style={styles.reportItem}
      onPress={() => openReport(item.report)}
    >
      <View style={styles.reportInfo}>
        <Text style={styles.reportDate}>
          {moment(item.date).format("DD MMM YYYY")}
        </Text>
        <Text style={styles.reportName}>{item.report_type}</Text>
      </View>
      <View style={styles.pdfIconContainer}>
        <Ionicons name="document-text-outline" size={28} color={COLORS.primary} />
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={COLORS.primary} />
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
      <SafeAreaView style={styles.container}>
        {isShowReportItem && selectedReport ? (
          // Report items with load more
          <>
            <View style={styles.headerContainer}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                  setIsShowReportItem(false);
                  setSelectedReport(null);
                }}
              >
                <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
                <Text style={styles.backButtonText}>Reports</Text>
              </TouchableOpacity>
              <Text style={styles.sectionTitle}>{selectedReport.name}</Text>
            </View>
            <View style={styles.listContainer}>
              <FlatList
                data={selectedReport.result}
                renderItem={renderReportItem}
                keyExtractor={(item) => item.report_id.toString()}
                scrollEnabled={true}
                onEndReached={loadMoreReports}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
              />
            </View>
          </>
        ) : (
          // Report list
          <View>
            <View style={styles.headerContainer}>
              <Text style={styles.header}>Patient Reports</Text>
            </View>
            <View style={styles.listContainer}>
              {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
              ) : (
                <FlatList
                  data={reportList}
                  showsVerticalScrollIndicator={false}
                  renderItem={renderReportType}
                  keyExtractor={(item) => item.name}
                  scrollEnabled={true}
                />
              )}
            </View>
          </View>
        )}
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
  closeButton: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 100,
    marginRight: 6,
    marginTop: 4,
    position: 'absolute',
    right: 0,
    top: -65,
  },
  headerContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  header: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
  },
  listContainer: {
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(10)
  },
  reportTypeCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 1,
  },
  reportTypeContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  reportIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  reportTypeTextContainer: {
    flex: 1,
  },
  reportTypeText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 2,
  },
  reportCount: {
    fontSize: 13,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginTop: 8,
  },
  reportItem: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#eee",
  },
  reportInfo: {
    flex: 1,
  },
  reportDate: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  reportName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  pdfIconContainer: {
    marginLeft: 12,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  backButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    marginLeft: 8,
  },
  footer: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default memo(PatientReports);