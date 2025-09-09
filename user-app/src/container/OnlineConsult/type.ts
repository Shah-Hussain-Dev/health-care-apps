import { NativeScrollEvent, NativeSyntheticEvent } from "react-native";
import { AppointmentTypes } from "type/appointment";

export interface TabScreenProps {
    allAppointments: AppointmentTypes[];
    loading: boolean;
    onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  }