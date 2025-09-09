import axios from "axios";
import { BASE_URL } from "configs/Const";
import { getItem } from "utils/localStorage/asynStorage";

export const apiCall = async (mobile?: string,url:string,method:string): Promise<any> => {
    const completeUrl = `${BASE_URL}/${url}`;
    try {
      const response = await fetch(completeUrl, {
        method:method,
        headers: method !=="GET"?  {
            'Content-Type': 'application/json',
          }:{},
        body: JSON.stringify({ mobile }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      return response.json();
    } catch (error) {
      throw error;
    }
  };

  export const postApiCall = async (data:any,url:string,method:string,formData=false): Promise<any> => {
    const completeUrl = `${BASE_URL}/${url}`;
    try {
      const response = await fetch(completeUrl, {
        method:method,
        headers: method !=="GET"?  {
            'Content-Type': 'application/json',
          }:{},
        body: formData ? data : JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      return response.json();
    } catch (error) {
      throw error;
    }
  };


// export const apiCallWithHeader = async (url:string,method:string,payload?:any) => {
//   const endpoint = `${BASE_URL}/${url}`;

//   try {
//     const token = await getItem('token');
//     if (token) {
//       const axiosConfig = {
//         method: method === 'GET' ? 'GET' : 'POST',
//         url: endpoint,
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         data: payload,
//       };

//       const response = await axios(axiosConfig);
//       return response.data;
//     }
//   } catch (error) {
//     console.error('Error:', error.message);
//     if (error.response) {
//       console.error('Error response data:', error.response.data);
//       console.error('Error response status:', error.response.data.status);
//     }
//   }
// };
export const apiCallWithHeader = async (url:string,method:string,payload?:any) => {
  const endpoint = `${BASE_URL}/${url}`;

  try {
    const token = await getItem('token');
    if (token) {
      const axiosConfig = {
        method: method === 'GET' ? 'GET' : 'POST',
        url: endpoint,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        data: payload,
      };

      const response = await axios(axiosConfig);
      return response.data;
    }
  } catch (error) {
    console.error('Error:', error.message);
    console.log('API endpoint:', endpoint); // Debug endpoint
    if (error.response) {
      console.error('Error response data:', error.response.data);
      console.error('Error response status:', error.response.data.status);
    }
  }}