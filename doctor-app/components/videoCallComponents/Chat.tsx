import { apiCall } from "@/api/services/api";
import { Appointments } from "@/types";
import { getUser } from "@/utils/storage";
import moment from "moment";
import React, { memo, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveHeight } from "react-native-responsive-dimensions";

type Props = {
  data: Appointments;
  visible: boolean;
  onClose: any;
};

type Message = {
  id: string;
  text: string;
  role: "doctor" | "patient";
  time: string;
};

const Chat = ({ visible, onClose, data }: Props) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [user, setUser] = useState<any>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const getUserData = async () => {
      const data = await getUser();
      setUser(data);
    };
    getUserData();
  }, []);


  const sendMessage = async () => {
    if (!message.trim()) return;

    const timestamp = new Date().toISOString();

    const newMessage = {
      appointment_id: data?.appointment?.appointments_id,
      receiver_id: data?.patient?.id,
      sender_id: user?.owner_id,
      message: message.trim(),
      timestamp: timestamp,
      message_type: "text",
      status: "sent",
      role: "doctor",
    };

    try {
      const response = await apiCall.getChats(newMessage);
      // console.log("Send message response", response);

      if (response?.status) {
        const newMsg: Message = {
          id: response.data.id.toString(),
          text: response.data.message,
          role: "doctor",
          timestamp: response.data.timestamp, // Store original timestamp
          displayTime: moment(response.data.timestamp).format("HH:mm"), // Formatted time
        };
        
        // Insert the message in correct chronological position
        setMessages((prev) => {
          const newMessages = [...prev, newMsg];
          return newMessages.sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
        });
        
        setMessage("");

        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    } catch (error) {
      console.log("Send Chat Error:", error);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageBubble,
        item.role === "doctor" ? styles.doctorBubble : styles.patientBubble,
      ]}
    >
      <Text style={item.role === "doctor" ? styles.doctorText : styles.patientText}>
        {item.text}
      </Text>
      <Text style={[styles.timeStamp, { color: item.role === "doctor" ? "#fff" : "#000" }]}>
        {item.displayTime}
      </Text>
    </View>
  );

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (visible && data?.appointment?.appointments_id && user?.owner_id) {
      fetchChatHistory(); // Initial fetch

      interval = setInterval(() => {
        fetchChatHistory(); // Poll every 5 seconds
      }, 2000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [visible, data?.appointment?.appointments_id, user?.owner_id]);

  const fetchChatHistory = async () => {
    try {
      const response = await apiCall.getChatHistory({
        appointment_id: data?.appointment?.appointments_id,
      });

      if (response?.status && response?.data) {
        const formattedMessages: Message[] = response.data.map((msg) => ({
          id: msg.id.toString(),
          text: msg.message,
          role: msg.role,
          timestamp: msg.timestamp, // Store original timestamp
          displayTime: moment(msg.timestamp).format("HH:mm"), // Formatted time
        }));

        setMessages((prevMessages) => {
          // Create a map of existing messages for quick lookup
          const existingMessages = new Map(prevMessages.map(m => [m.id, m]));
          
          // Add new messages or update existing ones
          const updatedMessages = [...prevMessages];
          formattedMessages.forEach(newMsg => {
            if (!existingMessages.has(newMsg.id)) {
              updatedMessages.push(newMsg);
            }
          });

          // Sort by original timestamp
          return updatedMessages.sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
        });

        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    } catch (error) {
      console.log("Chat History Error:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.chatBackdrop}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.chatContainer}
        >
          <View style={styles.chatHeader}>
            <Text style={styles.chatTitle}>Chat with {data.patient.name}</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.chatClose}>✕</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatBody}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
          <View style={styles.chatInputWrapper}>
            <TextInput
              placeholder="Type a message..."
              value={message}
              onChangeText={setMessage}
              style={styles.chatInput}
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity
              onPress={sendMessage}
              style={styles.chatSendButton}
            >
              <Text style={styles.chatSendIcon}>➤</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  chatBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  chatContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    paddingHorizontal: 16,
    height: responsiveHeight(65),
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  chatClose: {
    fontSize: 22,
    color: "#999",
  },
  chatBody: {
    paddingVertical: 10,
    flexGrow: 1,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    marginVertical: 6,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  doctorBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#007aff",
    borderBottomRightRadius: 0,
  },
  patientBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderBottomLeftRadius: 0,
  },
  doctorText: {
    fontSize: 16,
    color: "#fff",
  },
  patientText: {
    fontSize: 16,
    color: "#000",
  },
  timeStamp: {
    fontSize: 10,
    marginTop: 4,
    alignSelf: "flex-end",
  },
  chatInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
  chatInput: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    color: "#000",
    fontSize: 16,
  },
  chatSendButton: {
    marginLeft: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#007aff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  chatSendIcon: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default memo(Chat);