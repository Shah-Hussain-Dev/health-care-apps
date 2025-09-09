import { ABHA_BASE_URL } from "configs/Const";
import apiClient from "utils/api/apiClient";

const abhaEndpoints = {
    aadharOtp: "/abha/aadhaar-mobile-request-otp",
    verifyAadhaarOtp: "/abha/by-aadhaar-verify-otp",
    mobileUpdate: "/abha/aadhaar-mobile-request-otp",
    verifyMobileNumber:"/abha/by-mobile-verify-otp",
    abhaAddressSuggestion: "/abha/suggestion",
    addAbhaAddress: "/abha/abha-address",
    abhaCardPreview: "/profile/account/abha-card",
    UserDetails: "/profile/account",

};

// Abha Step 1
export const loginUser = async (aadhar: string, login_type: string) => {
  const response = await apiClient.post(abhaEndpoints.aadharOtp, {
    number:  Number(aadhar.replace(/-/g, "")),
    login_type,
  });
  return response;
};


export const verifyAadhaarOtp = async (otp: string, mobile_no:string, txnId: string) => {
  const response = await apiClient.post(abhaEndpoints.verifyAadhaarOtp, {
    otp,
    mobile_no,
    txnId,
  });
  return response;
};

export const mobileUpdate = async (number:string,login_type:string, txnId: string) => {
  const response = await apiClient.post(abhaEndpoints.mobileUpdate, {
    number,
    login_type,
    txnId,
  });
  return response;
};

export const verifyMobileNumber = async (otp: string, txnId: string) => {
  const response = await apiClient.post(abhaEndpoints.verifyMobileNumber, {
    otp,
    txnId,
  });
  return response;
};

export const getAbhaAddressSuggestions = async (txnId: string) => {
  try {
    const response = await apiClient.get(
      `${abhaEndpoints.abhaAddressSuggestion}?txnId=${txnId}`
    );
    return response.data; // contains {txnId, abhaAddressList}
  } catch (error) {
    console.error('Error fetching ABHA address suggestions:', error);
    throw error;
  }
};

export const addAbhaAddress = async ( txnId: string) => {
  try {
    const response = await apiClient.post(abhaEndpoints.addAbhaAddress,{
      txnId,
    });
    console.log("AbhaAddress:", response.data);
    return response.data;
  } catch (error) {
    console.error('Error adding ABHA address:', error);
    throw error;
  }
};


export const getAbhaCardPreview = async (profile_token: string) => {
  try {
    const res = await fetch(
      `${ABHA_BASE_URL}${abhaEndpoints.abhaCardPreview}?profile_token=${encodeURIComponent(profile_token)}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Failed with status ${res.status}`);
    }

    return await res.json(); // { message: "Success", data: "<base64>" }
  } catch (error) {
    console.error('Error fetching ABHA card preview:', error);
    throw error;
  }
};


export const getUserDetails = async (profile_token: string, kiosk_id: string) => {
  try {
    const res = await fetch(
      `${ABHA_BASE_URL}${abhaEndpoints.UserDetails}?profile_token=${encodeURIComponent(profile_token)}&kiosk_id=${encodeURIComponent(kiosk_id)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Failed with status ${res.status}`);
    }

    return await res.json(); // will return { status: true, data: { abha_data } }
  } catch (error) {
    console.error("Error fetching ABHA user details:", error);
    throw error;
  }
};
