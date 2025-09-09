import { LoginFormData } from "@/forms/validationSchema";
import { capitalizeFirstLetter } from "@/utils/utils";
import axiosInstance from "../axiosInstance";
import { API_ROUTES } from "../routes";
type AppointmentProps = {
  current_page?:number,
   per_page?:number,
   appointment_status?:string
}
export const apiCall = {
  login: async (data: LoginFormData) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.LOGIN, {
        mobile: "+91" + data.mobile,
      });
      // console.log("login response", response.data);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  verifyOtp: async (data: { mobile: string; otp: string }) => {
    try {
      const payload = {
        mobile: "+91" + data.mobile,
        otp: data.otp,
      };

      const response = await axiosInstance.post(API_ROUTES.VERIFY, payload);
      // console.log("verify response", response.data);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getProfile: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.PROFILE);
      // console.log("profile response", response.data);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  updateProfile: async (payload: any) => {
    try {
      const response = await axiosInstance.post(
        API_ROUTES.UPDATEPROFILE,
        payload
      );
      // console.log("update profile response", response.data);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getDashboardData: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.DASHBOARD);
      //   console.log("dashboard response", response.data)
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getDoctorSlots: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.SLOTS);
      //   console.log("doctor slots response", response.data)
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getTodaysSchedule: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.TODAYSCHEDULE);
      console.log("todays schedule response", response.data);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  getAppointmentList: async (current_page:number = 1, per_page:number = 10,appointment_status) => {
  try {
    console.log("appointment_status",appointment_status)
    console.log({
     current_page,
      per_page,
      appointment_status
    })
      const transformStatus =  capitalizeFirstLetter(appointment_status)
    const status = transformStatus ==="All" ? "":transformStatus
    const response = await axiosInstance.post(API_ROUTES.APPOINTMENT, {
     current_page,
      per_page,
      appointment_status:status
    });
    console.log("load more", response.data?.appointments?.length);
    return response.data;
  } catch (error) {
    console.log("Error", error);
  }
},
  getPrescriptionList: async (current_page = 1, per_page = 10) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.PRESCRIPTIONLIST, {
     current_page,
      per_page,
    });
      //   console.log("appointment list response", response.data)
      return response.data;
    } catch (error) {
      console.log("Error", error);
       return { status: false, message: "Failed to fetch prescriptions" };
    }
  },

 getReportList: async (patient_id: string, current_page = 1, perPage = 10) => {
  try {
    const response = await axiosInstance.post(API_ROUTES.PATIENTREPORTS, {
      patient_id: patient_id,
      current_page,
      per_page: perPage
    });
    return response.data;
  } catch (error) {
    console.error(
      "Full Error Details:\n",
      "Message:", error.message, "\n",
      "Stack:", error.stack, "\n",
      "Full Error Object:", JSON.stringify(error, null, 2), "\n",
      "Error Type:", typeof error, "\n",
      "Is Axios Error:", error.isAxiosError ? "Yes" : "No"
    );

    if (error.isAxiosError) {
      console.error(
        "Axios Specific Details:\n",
        "URL:", error.config?.url, "\n",
        "Method:", error.config?.method, "\n",
        "Request Data:", error.config?.data, "\n",
        "Response Status:", error.response?.status, "\n",
        "Response Data:", error.response?.data
      );
    }
    return null;
  }
},

  getVitals: async (patient_id: any) => {
    console.log("patient_id", patient_id);
    try {
      const formData = new FormData();
      formData.append("patient_id", patient_id);

      const response = await axiosInstance.post(API_ROUTES.VITALS, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getMedicine: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.MEDICINES);
      //   console.log("appointment list response", response.data)
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  getAllergy: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.ALLERGYS);
      //   console.log("appointment list response", response.data)
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  getScheduleList: async () => {
    try {
      const response = await axiosInstance.get(API_ROUTES.SCHEDULELIST);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  updateSchedule: async (payload: any) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.SCHEDULEUPDATE, payload);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  addPrescription: async (payload: any) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.ADDPRISCRIPTION, payload);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getChats: async (payload: any) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.CHAT, payload);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  getChatHistory: async (payload: any) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.CHATHISTORY, payload);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },

  getRecordCall : async (payload: any) => {
    try {
      const response = await axiosInstance.post(API_ROUTES.RECORDCALL, payload);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },
  logout: async () => {
    try {
      const response = await axiosInstance.post(API_ROUTES.LOGOUT);
      return response.data;
    } catch (error) {
      console.log("Error", error);
    }
  },


};
