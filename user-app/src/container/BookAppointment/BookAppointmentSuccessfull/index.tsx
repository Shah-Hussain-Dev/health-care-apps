import React, { memo, useEffect } from "react";
import { StyleSheet } from "react-native";
import StatusScreenItem from "components/StatusScreenItem";
import { onDisplayNotification } from "utils/pushNotification/pushNotification";
import { Routes } from "configs";


export default memo(() => {
  useEffect(()=>{
    onDisplayNotification({
      title: 'Appointment',
      body: 'Appointment booked successfully',
      // id:Routes.AllConsultations, // Provide a unique action ID
    })
  },[])
  return (
    <>
      <StatusScreenItem
        img="sentAppointment"
        status="Appointment Booked Successfull!"
        detail1={`You appointment has been sent.`}
        detail2=" doctor will response you soon."
      />

    </>
  );
});

