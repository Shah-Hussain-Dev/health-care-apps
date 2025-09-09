// useAppointment.ts

import { useDispatch } from 'react-redux';
import { updateAppointmentData } from 'redux/reducers/bookappointmentSlice';


export const useAppointment = () => {
  const dispatch = useDispatch();

  const handleAppointment = (data: { [key: string]: string | boolean }) => {
    dispatch(updateAppointmentData(data));
  };

  return { handleAppointment };
};


// usage 
// const { handleAppointment } = useAppointment();