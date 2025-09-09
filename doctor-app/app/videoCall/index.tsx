import { apiCall } from "@/api/services/api";
import Chat from "@/components/videoCallComponents/Chat";
import PatientReports from "@/components/videoCallComponents/PatientReports";
import Prescription from "@/components/videoCallComponents/Prescription";
import Vitals from "@/components/videoCallComponents/Vitals";
import { COLORS } from "@/styles/styles";
import { Appointments } from "@/types";
import requestCameraAndAudioPermission from "@/utils/Permissions";
import { isTablet } from "@/utils/utils";
import { useNavigation } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import {
  FileSearch,
  FileText,
  MessageCircleMore,
  Mic,
  MicOff,
  MoreVertical,
  PhoneOff,
  Stethoscope,
  SwitchCamera,
  User,
  Video,
  VideoOff,
  X
} from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  BackHandler,
  Dimensions,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import {
  ChannelProfileType,
  ClientRoleType,
  createAgoraRtcEngine,
  IRtcEngine,
  RtcSurfaceView,
} from "react-native-agora";
import {
  responsiveFontSize,
  responsiveHeight
} from "react-native-responsive-dimensions";
import { SafeAreaView } from "react-native-safe-area-context";

const screenData = Dimensions.get("window");
const screenWidth = screenData.width;
const screenHeight = screenData.height;
const isLandscape = screenWidth > screenHeight;
const dummyVitals = Array(10).fill({ label: "Height", value: "210.08 cm" });

// Define types for params.data

export default function VideoCallScreen() {
  // Agora state
  const _engine = useRef<IRtcEngine | null>(null);
  const [isJoined, setJoined] = useState(false);
  const [peerIds, setPeerIds] = useState<number[]>([]);
  const [uid] = useState(0);
  const [micMuted, setMicMuted] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [remoteAudioMuted, setRemoteAudioMuted] = useState<{ [uid: number]: boolean }>({})
  const [remoteVideoMuted, setRemoteVideoMuted] = useState<{
    [uid: number]: boolean;
  }>({});

  const [isChatVisible, setChatVisible] = useState(false);
  const [isCameraSwitched, setIsCameraSwitched] = useState(false);
  const navigation = useNavigation();
  const [isConnected, setIsConnected] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
  const [bottomSheetType, setBottomSheetType] = useState<
    "Prescription" | "Vitals" | "Reports" | null
  >(null);
  const [miniModalVisible, setMiniModalVisible] = useState(false);
  const [orientation, setOrientation] = useState(isLandscape ? 'landscape' : 'portrait');

  const params = useLocalSearchParams();
  let data: Appointments | undefined = undefined;
  if (params.data && typeof params.data === "string") {
    try {
      data = JSON.parse(params.data) as Appointments;
    } catch {
      data = undefined;
    }
  } else if (
    params.data &&
    typeof params.data === "object" &&
    !Array.isArray(params.data)
  ) {
    data = params.data as Appointments;
  }
  console.log("params", data);

  // Track orientation changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      const newIsLandscape = window.width > window.height;
      setOrientation(newIsLandscape ? 'landscape' : 'portrait');
    });

    return () => subscription?.remove();
  }, []);

  // Agora config
  const connectionData = {
    appId: "8236db2f2e834bd2a5445012acf30c6c",
    channel: data?.appointment?.channel_name || "",
    token: data?.appointment?.doctor_agora_token || "",
  };

  // useEffect to initialize and start the call
  useEffect(() => {
    const initializeAndJoin = async () => {
      // setCameraEnabled(true)
      // 1. Check for valid connection data before starting
      if (connectionData.channel && connectionData.token) {
        if (Platform.OS === "android") {
          await requestCameraAndAudioPermission();
        }
        await startCall(); // This function will initialize and join
      } else {
        console.error("Agora Error: Channel Name or Token is missing.");
        ToastAndroid.show(
          "Failed to retrieve call details.",
          ToastAndroid.LONG
        );
      }
    };

    initializeAndJoin();
    // 2. Cleanup function to run on component unmount
    return () => {
      endCall();
    };
  }, []);

  const agoraEventLogger = (eventName: string, ...args: any[]) => {
    console.log(`[Agora Logger] Event: "${eventName}"`, ...args);
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        confirmEndCall();
        return true;
      }
    );
  
    return () => backHandler.remove();
  }, []);

  // Agora init
  const init = async () => {
    try {
      const { appId } = connectionData;
      _engine.current = await createAgoraRtcEngine();
      await _engine.current.initialize({ appId });

      // ✅ FIX 1: Use the 'Communication' profile for 1-on-1 calls.
      // This profile doesn't require setting a client role.
      await _engine.current.setChannelProfile(
        ChannelProfileType.ChannelProfileCommunication
      );

      await _engine.current.setClientRole(ClientRoleType.ClientRoleAudience);
      await _engine.current.enableVideo();
      await _engine.current.startPreview();
      // ✅ STEP 1: Define which events to log for debugging
      const eventsToLog = [
        "onJoinChannelSuccess",
        "onLeaveChannel",
        "onUserJoined",
        "onUserOffline",
        "onConnectionStateChanged",
        "onConnectionLost",
        "onRemoteVideoStateChanged",
        "onLocalVideoStateChanged",
        "onTokenPrivilegeWillExpire",
        "onRequestToken",
        "onError",
      ];

      // ✅ STEP 2: Attach the logger to each event
      eventsToLog.forEach((eventName) => {
        // The type casting here is to satisfy TypeScript, as the listener signatures vary
        _engine.current?.addListener(eventName as any, (...args: any[]) => {
          agoraEventLogger(eventName, ...args);
        });
      });
      // ✅ FIX 2: Improved event listeners for robust peer handling
      _engine.current?.addListener("onJoinChannelSuccess", (connection) => {
        console.log("Successfully joined channel:", connection.channelId);
        setJoined(true);
        setIsConnected(true);
      });

      _engine.current?.addListener("onUserJoined", (connection, uid) => {
        console.log("Remote user joined with uid:", uid);
        ToastAndroid.show(`Consultation  Started.`, ToastAndroid.SHORT);
        // Correctly add the new user to the state
        setPeerIds((prevPeerIds) => [...prevPeerIds, uid]);
      });

      _engine.current?.addListener("onUserOffline", (connection, remoteUid) => {
        console.log("Remote user left with uid:", remoteUid);
        ToastAndroid.show(`Patient has left.`, ToastAndroid.SHORT);
        setPeerIds((prevPeerIds) =>
          prevPeerIds.filter((uid) => uid !== remoteUid)
        );
        // Remove video mute state for user
        setRemoteVideoMuted((prev) => {
          const updated = { ...prev };
          delete updated[remoteUid];
          return updated;
        });
        // Remove audio mute state for user
        setRemoteAudioMuted((prev) => {
          const updated = { ...prev };
          delete updated[remoteUid];
          return updated;
        });
      });

      _engine.current?.addListener(
        "onUserMuteVideo",
        (connection, remoteUid, muted) => {
          console.log("Remote user video muted:", remoteUid, muted);
          setRemoteVideoMuted((prev) => ({
            ...prev,
            [remoteUid]: muted,
          }));
        }
      );

      _engine.current?.addListener("onUserMuteAudio", (connection, remoteUid, muted) => {
        console.log("Remote user audio muted:", remoteUid, muted);
        setRemoteAudioMuted((prev) => ({
          ...prev,
          [remoteUid]: muted,
        }));
      });
    } catch (e) {
      console.error("Agora init error:", e);
    }
  };

  // Start call
  const startCall = async () => {  
    try {
      // API call to mark start
      const response = await apiCall.getRecordCall({
        call: true,
        appointment_id: data?.appointment?.appointments_id,
      });;
  
      await init();
      await _engine.current?.joinChannel(
        connectionData.token,
        connectionData.channel,
        parseInt(data?.appointment?.doctor_agora_id || "0"),
        {}
      );
    } catch (e) {
      console.error("Start call error:", e);
    }
  };

  // End call
  const endCall = async () => {
    try {
      // API call to mark end
      const response = await apiCall.getRecordCall({
        call: false,
        appointment_id: data?.appointment?.appointments_id,
      });
  
      _engine.current?.leaveChannel();
      _engine.current?.removeAllListeners();
      _engine.current?.release();
    } catch (e) {
      console.error("End call error:", e);       
    }
  
    setPeerIds([]);
    setJoined(false);
    setIsConnected(false);
  
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.replace("/(tabs)");
    }
  };

  const confirmEndCall = () => {
    Alert.alert(
      "End Call",
      "Are you sure you want to end this call?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => endCall(),
        },
      ],
      { cancelable: false }
    );
  };

  // Mic/camera controls
  const toggleAudio = async () => {
    if (_engine.current) {
      await _engine.current.enableLocalAudio(micMuted);
      setMicMuted((m) => !m);
    }
  };
  const toggleVideo = async () => {
    if (_engine.current) {
      await _engine.current.enableLocalVideo(!cameraEnabled);
      setCameraEnabled((c) => !c);
    }
  };
  const switchCamera = async () => {
    if (_engine.current) {
      await _engine.current.switchCamera();
      setIsCameraSwitched((c) => !c);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const toggleOptions = () => {
    setMiniModalVisible((prev) => !prev);
  };

  const openBottomSheet = (type: typeof bottomSheetType) => {
    setMiniModalVisible(false);
    setBottomSheetType(type);
    setBottomSheetVisible(true);
  };

  // Get dynamic styles based on orientation
  const getStyles = () => styles(orientation === 'landscape');

  const currentStyles = getStyles();

  return (
    <SafeAreaView style={currentStyles.container}>
      <View style={currentStyles.header}>
        {/* <Text style={currentStyles.headerTitle}></Text> */}
      </View>

      {/* Main Content Area */}
      <View style={currentStyles.mainContent}>
        {/* Remote Video Section (Patient) */}
        <View style={currentStyles.remoteVideoSection}>
          <View style={currentStyles.remoteVideo}>
            {peerIds.length > 0 ? (
              remoteVideoMuted[peerIds[0]] ? (
                <View style={currentStyles.videoPlaceholder}>
                  <Text style={currentStyles.placeholderText}>
                    <User size={responsiveFontSize(15)} color="#9ca3af" />
                  </Text>
                </View>
              ) : (
                <View style={currentStyles.videoContainer}>
                  <RtcSurfaceView
                    style={StyleSheet.absoluteFillObject}
                    canvas={{ uid: peerIds[0] }}
                  />
                </View>
              )
            ) : (
              <View style={currentStyles.waitingContainer}>
                <Text>Waiting for patient to join...</Text>
              </View>
            )}
            
            {peerIds.length > 0 && (
              <View style={currentStyles.remoteBottomBar}>
                <Text style={currentStyles.userName}>
                  {data?.patient?.name}
                </Text>
                <TouchableOpacity>
                  <View style={currentStyles.remoteUserMicIcon}>
                    {!remoteAudioMuted[peerIds[0]] ? (
                      <Mic size={15} color="black" />
                    ) : (
                      <MicOff size={15} color="black" />
                    )}
                  </View>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Right Side Section (Doctor + Patient Details) - Only visible in landscape */}
        {orientation === 'landscape' && (
          <View style={currentStyles.rightSection}>
            {/* Doctor Video */}
            <View style={currentStyles.doctorVideoContainer}>
              {isJoined && (cameraEnabled ? (
                <View style={currentStyles.doctorVideoWrapper}>
                  <RtcSurfaceView
                    style={StyleSheet.absoluteFillObject}
                    canvas={{
                      uid: parseInt(data?.appointment?.doctor_agora_id || "0"),
                    }}
                  />
                </View>
              ) : (
                <View style={currentStyles.doctorVideoPlaceholder}>
                  <Text>
                    <User size={48} color="#9ca3af" />
                  </Text>
                </View>
              ))}
              <View style={currentStyles.doctorLabel}>
                <Text style={currentStyles.localName}>You</Text>
                <TouchableOpacity>
                  <View style={currentStyles.doctormicIcon}>
                    {!micMuted ? (
                      <Mic size={15} color="black" />
                    ) : (
                      <MicOff size={15} color="black" />
                    )}
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Patient Details */}
            <View style={currentStyles.patientDetailsCard}>
              <Text style={currentStyles.sectionTitle}>Patient Details</Text>
              <View style={currentStyles.rowLabel}>
                <Text style={currentStyles.boldText}>Name</Text>
                <Text style={currentStyles.boldText}>Age</Text>
              </View>
              <View style={currentStyles.rowValue}>
                <Text>{data?.patient?.name}</Text>
                <Text>{data?.patient?.age}Y</Text>
              </View>
              <View style={currentStyles.rowLabel}>
                <Text style={currentStyles.boldText}>Gender</Text>
              </View>
              <View style={currentStyles.rowValue}>
                <Text>{data?.patient?.gender}</Text>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* Portrait mode patient section */}
      {orientation === 'portrait' && (
        <View style={currentStyles.patientSection}>
          <View style={currentStyles.patientCard}>
            {isJoined && (cameraEnabled ? (
              <View style={currentStyles.portraitDoctorVideoWrapper}>
                <RtcSurfaceView
                  style={StyleSheet.absoluteFillObject}
                  canvas={{
                    uid: parseInt(data?.appointment?.doctor_agora_id || "0"),
                  }}
                />
              </View>
            ) : (
              <View style={currentStyles.portraitDoctorPlaceholder}>
                <Text>
                  <User size={48} color="#9ca3af" />
                </Text>
              </View>
            ))}
            <View style={currentStyles.doctorSection}>
              <Text style={currentStyles.localName}>You</Text>
              <TouchableOpacity>
                <View style={currentStyles.doctormicIcon}>
                  {!micMuted ? (
                    <Mic size={15} color="black" />
                  ) : (
                    <MicOff size={15} color="black" />
                  )}
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={currentStyles.patientDetailsCard}>
            <Text style={currentStyles.sectionTitle}>Patient Details</Text>
            <View style={currentStyles.rowLabel}>
              <Text style={currentStyles.boldText}>Name</Text>
              <Text style={currentStyles.boldText}>Age</Text>
            </View>
            <View style={currentStyles.rowValue}>
              <Text>{data?.patient?.name}</Text>
              <Text>{data?.patient?.age}Y</Text>
            </View>
            <View style={currentStyles.rowLabel}>
              <Text style={currentStyles.boldText}>Gender</Text>
            </View>
            <View style={currentStyles.rowValue}>
              <Text>{data?.patient?.gender}</Text>
            </View>
          </View>
        </View>
      )}

      {/* Video call controls */}
      <View style={currentStyles.callControls}>
        <TouchableOpacity
          onPress={toggleAudio}
          style={[
            currentStyles.controlBtn,
            { backgroundColor: micMuted ? "#EF4444" : "#F1F5F9" },
          ]}
        >
          {!micMuted ? (
            <Mic size={24} color="black" />
          ) : (
            <MicOff size={24} color="white" />
          )}
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={toggleVideo} 
          style={[
            currentStyles.controlBtn, 
            { backgroundColor: !cameraEnabled ? "#EF4444" : "#F1F5F9" }
          ]}
        >
          {cameraEnabled ? (
            <Video size={24} color="black" />
          ) : (
            <VideoOff size={24} color="white" />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={switchCamera}
          style={[
            currentStyles.controlBtn,
            { backgroundColor: isCameraSwitched ? "#EF4444" : "#F1F5F9" },
          ]}
        >
          <SwitchCamera
            size={24}
            color={!isCameraSwitched ? "black" : "#fff"}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setChatVisible(true)}
          style={currentStyles.controlBtn}
        >
          <MessageCircleMore size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={confirmEndCall}
          style={[currentStyles.controlBtn, currentStyles.endCall]}
        >
          <PhoneOff size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleOptions} style={currentStyles.controlBtn}>
          <MoreVertical size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Chat component as modal */}
      <Chat visible={isChatVisible} onClose={() => setChatVisible(false)} data={data} />

      {miniModalVisible && (
        <TouchableOpacity
          style={currentStyles.backdrop}
          activeOpacity={1}
          onPress={() => setMiniModalVisible(false)}
        >
          <View style={currentStyles.miniModal}>
            <TouchableOpacity
              onPress={() => openBottomSheet("Prescription")}
              style={currentStyles.modalItem}
            >
                 <FileText size={24} color={COLORS.primary} />
              <Text style={currentStyles.modalText}> Prescription</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => openBottomSheet("Vitals")}
              style={currentStyles.modalItem}
            >
              <Stethoscope size={24} color={COLORS.primary} />
              <Text style={currentStyles.modalText}> Patient Vitals</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => openBottomSheet("Reports")}
              style={currentStyles.modalItem}
            >
              <FileSearch size={24} color={COLORS.primary} />
              <Text style={currentStyles.modalText}> Patient Reports</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}

      <Modal
        visible={bottomSheetVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setBottomSheetVisible(false)}
      >
        <Pressable
          style={currentStyles.overlay}
          onPress={() => setBottomSheetVisible(false)}
        />
        <TouchableOpacity
          style={currentStyles.closeButton}
          onPress={() => setBottomSheetVisible(false)}
        >
          <X size={20} color="gray" />
        </TouchableOpacity>
        <View style={currentStyles.bottomSheet}>
          <View style={currentStyles.bottomSheetHeader}>
          </View>

          {bottomSheetType === "Vitals" && <Vitals onClose={() => setBottomSheetVisible(false)} data={params.data} />}
          {bottomSheetType === "Prescription" && <Prescription onClose={() => setBottomSheetVisible(false)} data={params?.data} />}
          {bottomSheetType === "Reports" && <PatientReports onClose={() => setBottomSheetVisible(false)} data={params.data} />}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = (isLandscape: boolean) => StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F8FAFC" 
  },
  header: {
    paddingBottom: 10,
    paddingLeft: 16,
    alignItems: "flex-start",
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: "600" 
  },
  
  // Main content container
  mainContent: {
    flex: 1,
    flexDirection: isLandscape ? 'row' : 'column',
    paddingHorizontal: 16,
  },

  // Remote video section (Patient)
  remoteVideoSection: {
    flex: isLandscape ? 0.5 : 1,
    paddingRight: isLandscape ? 8 : 0,
  },
  remoteVideo: {
    backgroundColor: "#E5E7EB",
    height: isLandscape ? '81%' : responsiveHeight(isTablet ? 69 : 52),
    borderRadius: 12,
    marginBottom: isLandscape ? 0 : 8,
    justifyContent: "space-between",
    overflow: 'hidden', // Added to ensure border radius is applied
  },
  videoContainer: { 
    position: 'absolute', 
    bottom: 0, 
    right: 0, 
    width: '100%', 
    height: '100%', 
    borderRadius: 12, 
    overflow: 'hidden' 
  },
  videoPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12
  },
  placeholderText: { 
    color: "white", 
    fontSize: 16 
  },
  waitingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  remoteBottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 10, 
    marginTop: 10,
    position: 'absolute',
    top: 0,
    left:0,
    width: '100%',
  },
  userName: {
    fontSize: responsiveFontSize(isTablet ? 1 : 1.5),
    fontWeight: "600",
    backgroundColor: "rgba(255,255,255,0.6)",
    paddingHorizontal: 10,
    borderRadius: 100,
    padding: 5,
    marginBottom: 8,
  },
  // Added style for remote user mic icon
  remoteUserMicIcon: {
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: 4,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999
  },

  // Right section for landscape (Doctor + Patient Details)
  rightSection: {
    flex: 0.5,
    paddingLeft: 8,
    // justifyContent: 'space-between',
  },
  doctorVideoContainer: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    height: isLandscape ? '50%' : 150,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
    overflow: 'hidden', // Added to ensure border radius is applied
  },
  // Added wrapper for doctor video in landscape with border radius
  doctorVideoWrapper: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "100%",
    height: "100%",
    borderRadius: 12,
    overflow: 'hidden', // This ensures the video respects the border radius
  },
  doctorVideoPlaceholder: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "#1e2d39",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  doctorLabel: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 1,
    bottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    width: "100%",
    paddingHorizontal: 10
  },

  // Portrait mode patient section
  patientSection: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
    marginBottom: 12,
    position: 'absolute',
    bottom: responsiveHeight(7)
  },
  patientCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    flex: isTablet ? 0.5 : 0.7,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden', // Added to ensure border radius is applied
  },
  // Added wrapper for doctor video in portrait with border radius
  portraitDoctorVideoWrapper: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "100%",
    height: "100%",
    borderRadius: 12,
    overflow: 'hidden', // This ensures the video respects the border radius
  },
  portraitDoctorPlaceholder: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "#1e2d39",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  doctorSection: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 1,
    bottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    width: "100%",
    paddingHorizontal: 10
  },

  // Patient details card
  patientDetailsCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    flex: isLandscape ? 0 : 1,
    height: isLandscape ? 'auto' : 'auto',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: { 
    fontWeight: "700", 
    marginBottom: 8, 
    color: "#3B82F6" 
  },
  boldText: {
    fontWeight: "bold",
  },
  localName: {
    fontSize: responsiveFontSize(isTablet ? 1 : 1.5),
    fontWeight: "500",
    backgroundColor: "rgba(255,255,255,0.6)",
    paddingHorizontal: 8,
    padding: 2,
    borderRadius: 100,
  },
  doctormicIcon: {
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: 4,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999
  },
  rowLabel: {
    fontSize: 12,
    color: "#000",
    flexDirection: "row",
    fontWeight: "bold",
    gap: 18,
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  rowValue: {
    fontSize: 14,
    color: "#6B7280",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },

  // Call controls
  callControls: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.6)",
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  controlBtn: {
    backgroundColor: "#F1F5F9",
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  endCall: { 
    backgroundColor: "#EF4444" 
  },

  // Modal styles
  bottomSheetHeader: {
    width: "100%",
    alignItems: "flex-end",
    marginBottom: 10,
  },
  closeButton: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 100,
    marginRight: 6,
    alignSelf: 'flex-end',
    marginTop: 'auto',
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    maxHeight: "80%",
    zIndex: 99999
  },
  sheetTitle: { 
    fontWeight: "600", 
    fontSize: 16, 
    marginBottom: 12 
  },
  vitalCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 12,
    margin: 8,
    alignItems: "center",
    flex: 1,
    maxWidth: (screenWidth - 64) / 2,
  },
  vitalLabel: { 
    fontSize: 14, 
    fontWeight: "500" 
  },
  vitalValue: { 
    fontSize: 16, 
    fontWeight: "700" 
  },
  miniModal: {
    width: "90%",
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 10000
  },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
    borderRadius: 8,
  },
  modalText: {
    paddingHorizontal: 12,
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    zIndex: 1000
  },
});