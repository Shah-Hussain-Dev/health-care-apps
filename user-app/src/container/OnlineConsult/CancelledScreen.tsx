import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { TabScreenProps } from "./type";
import MiniLoader from "components/Loader/MiniLoader";
import React, { memo, useState } from "react";
import { NativeScrollEvent, ScrollView, View } from "react-native";
import { renderAppointments } from "./AllConsultations";
import CustomStatusBar from "components/CustomStatusBar/CustomStatusBar";
import { useTheme } from "configs/theme/ThemeProvider";
import { NativeSyntheticEvent } from "react-native";

const CancelledScreen: React.FC<TabScreenProps> = ({ allAppointments, loading }) => {
  // Call useBottomTabBarHeight hook here
  const getBottomTabBarHeight = useBottomTabBarHeight();
  const {theme,toggleTheme,isDarkMode} =useTheme()
  const [isBlurred, setIsBlurred] = useState(false);
    const bottomOffsets = Math.floor(getBottomTabBarHeight)+ 20;
    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y;
      setIsBlurred(offsetY > 0);
    };
  return (
    <ScrollView
      className="mt-5"
      contentContainerStyle={{ paddingBottom: bottomOffsets}}
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
    >
    
      <View className="w-[100%] items-center self-center">
        {loading ? (
          <MiniLoader />
        ) : (
          renderAppointments('cancelled', allAppointments)
        )}
      </View>
    </ScrollView>
  );
};

export default memo(CancelledScreen);
