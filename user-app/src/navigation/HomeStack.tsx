import React, { memo, useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { Routes } from "configs";
import Home from "container/HomeDashboard/Home";
import Reports from "container/HomeDashboard/Reports/Reports";
import { Alert, BackHandler } from "react-native";

const Stack = createStackNavigator();

const HomeStack = memo(() => {
  // useEffect(() => {
  //   const handleBackButton = () => {
  //     Alert.alert("Are you Sure.", "Are you sure you want to close the app?",[
  //       {text: "Cancel", onPress:()=>null, style: "cancel"},
  //       {text: "Yes", onPress:()=>BackHandler.exitApp()}
  //     ])
  //     return true;
  //   };
  //   BackHandler.addEventListener('hardwareBackPress', handleBackButton);
  //   return () =>  BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
  // }, []);
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={Routes.Home}
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={Routes.Report}
        component={Reports}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
});

export default HomeStack;
