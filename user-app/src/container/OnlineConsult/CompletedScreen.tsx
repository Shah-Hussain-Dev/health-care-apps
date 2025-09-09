import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import MiniLoader from "components/Loader/MiniLoader";
import { ScrollView, View } from "react-native";
import { renderAppointments } from "./AllConsultations";
import { TabScreenProps } from "./type";
import React, { memo } from "react";

const CompletedScreen: React.FC<TabScreenProps> = ({
    allAppointments,
    loading,
    onScroll,
  }) => {
  
    const  getBottomTabBarHeight = useBottomTabBarHeight();
    
    const bottomOffsets = Math.floor(getBottomTabBarHeight)+ 20;
    return (
      <ScrollView contentContainerStyle={{paddingBottom:bottomOffsets}} className="mt-5" showsVerticalScrollIndicator scrollEventThrottle={16}> 
        <View className="w-[100%] items-center self-center">
          {loading ? (
            <MiniLoader />
          ) : (
            renderAppointments('completed', allAppointments)
          )}
  
          {/* <Text className='text-red-600' onPress={()=>navigate(Routes.ViewReport,{pdf:"https://s3.ap-south-1.amazonaws.com/yolo.django.stg/prescription-0172a106aab0.pdf"})}>View PDF</Text> */}
        </View>
        {/* <Loader loading={loading}/> */}
      </ScrollView>
    );
  };

  export default memo(CompletedScreen);