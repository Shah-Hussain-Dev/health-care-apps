import { apiCall } from "@/api/services/api";
import { RootState } from "@/store";
import { logout } from "@/store/authSlice";
import { COLORS } from "@/styles/styles";
import { clearAuth } from "@/utils/storage";
import { isTablet } from "@/utils/utils";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useNavigation } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LogOutIcon } from "lucide-react-native";
import React from "react";
import {
  Alert,
  Image, ScrollView, StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  // const [profile, setProfile] = React.useState<Profile | null>(null);
  // const [loading, setLoading] = React.useState(false);
  const { data: profile, loading } = useSelector((state: RootState) => state.profile);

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
                
              }
                 if (result?.expired) {
                dispatch(logout()); // ⬅️ Reset doctor info
                clearAuth();
                navigation.reset({
                  index: 0,
                  routes: [{ name: "login" }],
                });
                 
              }
            } catch (error) {
              console.log("Logout error:", error);
              Alert.alert("Error", "Something went wrong during logout");
            }
          },
        },
      ]);
    };
  

  const menuItems = [
    { title: "Update Profile", icon: "person-outline", route: "/profile" },
  { title: "Privacy Policy", icon: "lock-closed-outline", route: "/privacy-policy" },
  { title: "Terms & Conditions", icon: "document-text-outline", route: "/terms-conditions" },
   { title: "Help & Support", icon: "help-circle-outline", route: "/help-support" },
    // { title: "Logout", icon: "log-out-outline", onclick: handleLogout },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />
 
      {/* Profile Header */}
      <LinearGradient
        colors={["#89CFF0", "#7F9CF5"]}
        style={styles.profileHeader}
      >
      
         <>
            <View style={styles.avatarWrapper}>
              <Image
                source={{ uri: profile?.user?.img_url }}
                style={styles.avatar}
              />
            </View>
            <Text style={styles.name}>{profile?.user?.full_name}</Text>
            <Text style={styles.email}>{profile?.user?.email}</Text>
            <Text style={styles.phone}>{profile?.user?.phone}</Text>
          </>
      </LinearGradient>

      {/* Menu List */}
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContentContainer}
      >
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => router.push(item.route)}
          >
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon} size={20} color={COLORS.primary} style={styles.menuIcon} />
              <Text style={styles.menuText}>{item.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
          </TouchableOpacity>
          
        ))}
         <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <View style={styles.menuLeft}>
              {/* <Ionicons name={item.icon} size={20} color={COLORS.primary} style={styles.menuIcon} /> */}
              <LogOutIcon size={18} color="#EF4444" />
              <Text style={{ fontSize: isTablet ? 18 : 15, marginLeft: 12, fontWeight: "500", color: "#000" }}> Logout</Text>
            </View>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  logoutButton: {
    flexDirection: "row",
    // justifyContent: "center",
    // alignItems: "center",
    paddingVertical: isTablet ? 25 : 20,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  profileHeader: {
    alignItems: "center",
    paddingVertical: isTablet ? 40 : 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  avatarWrapper: {
    height: 100,
    width: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
    overflow: "hidden",
    marginBottom: 12,
    backgroundColor: "#fff",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  avatar: {
    height: "100%",
    width: "100%",
    borderRadius: 50,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginTop: 8,
  },
  email: {
    fontSize: 14,
    color: "#fff",
    marginTop: 2,
  },
  phone: {
    fontSize: isTablet ? 14 : 12,
    color: "#fff",
    marginTop: 2,
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: isTablet ? 25 : 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    marginRight: 12,
  },
  menuText: {
    fontSize: isTablet ? 18 : 15,
    fontWeight: "500",
    color: "#000",
  },
    scrollContainer: {
    flex: 1,
    marginBottom: 20,
  },
  scrollContentContainer: {
    paddingBottom: 70, // Add some padding at the bottom
  },
});
