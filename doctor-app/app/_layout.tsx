import { useFrameworkReady } from "@/hooks/useFrameworkReady";
import { getOnboarding, getUser } from "@/utils/storage";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "expo-dev-client";
import * as Device from "expo-device";
import { router, Stack } from "expo-router";
import * as ScreenOrientation from "expo-screen-orientation";

import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { View } from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";
import { store } from "../store";
try {
  SplashScreen.preventAutoHideAsync();
} catch (e) {
  console.warn("Splash screen error:", e);
}
const queryClient = new QueryClient();
function RootLayoutInner() {
  useFrameworkReady();

  const [fontsLoaded] = useFonts({
    "Inter-Regular": Inter_400Regular,
    "Inter-Medium": Inter_500Medium,
    "Inter-SemiBold": Inter_600SemiBold,
    "Inter-Bold": Inter_700Bold,
  });
  const insets = useSafeAreaInsets();

useEffect(() => {
  const setOrientation = async () => {
    try {
      const deviceType = await Device.getDeviceTypeAsync();
      if (deviceType === Device.DeviceType.TABLET) {
        // Allow both orientations on tablets
        await ScreenOrientation.unlockAsync();
      } else {
        // Lock portrait on mobiles
        await ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.PORTRAIT_UP
        );
      }
    } catch (e) {
      console.warn("Orientation lock error:", e);
    }
  };

  setOrientation();
}, []);



  useEffect(() => {
    const init = async () => {
      try {
        if (!fontsLoaded) return;

        await SplashScreen.hideAsync();

        const onboarding = await getOnboarding();
        if (onboarding === null) {
          router.replace("/onboarding");
        } else {
          const user = await getUser();
          if (user === null) {
            router.replace("/login");
          } else {
            router.replace("/(tabs)");
          }
        }
      } catch (error) {
        console.error("App init error:", error);
      }
    };

    init();
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, paddingBottom: insets.bottom }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="login" />
        <Stack.Screen name="doctor-profile" />
        <Stack.Screen name="videoCall/" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </View>
  );
}
export default function RootLayout() {
  useFrameworkReady();
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <RootLayoutInner />
          <Toast />
        </Provider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
