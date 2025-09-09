// import axios from 'axios';
// import { BASIC_CHECK_UP_REPORT, LATEST_HEALTH_REPORT } from 'configs/Const';
// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   FlatList,
//   ScrollView,
//   Image
// } from 'react-native';
// import RNFS from 'react-native-fs';
// import { ActivityIndicator } from 'react-native-paper';
// import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
// import { useSelector } from 'react-redux';
// import { RootState } from 'redux/store/store';
// import { BasicReportType } from 'type/reports/basicReportType';
// import { apiCallWithHeader } from 'utils/api/apiCall';
// import { getUserToken } from 'utils/localStorage/asynStorage';
// import { GoogleGenAI } from "@google/genai";
// import moment from 'moment';
// import { formatFullDateAndTime } from 'utils/time/formatDate';
// import { useTheme } from 'configs/theme/ThemeProvider';
// import CircularProgress from 'react-native-circular-progress-indicator';
// import { Colors } from 'configs';
// import { CustomText } from 'components/Text/CustomText';
// import LottieView from 'lottie-react-native';
// import { LOTTIE } from 'assets/lottifies';
// const dummyResponse = {
//   "id": 5675,
//   "healthscore": 71,
//   "timeStamp": "2025-02-11 11:35:37",
//   "summary": "CRITICAL: This health report indicates a medical emergency. Severe dehydration, tachycardia, and severe hypoxemia require immediate medical attention.",
//   "recommendations": [
//     "SEEK IMMEDIATE MEDICAL ATTENTION. CALL EMERGENCY SERVICES.",
//     "Follow medical professional's instructions regarding hydration and nutrition.",
//     "Undergo a thorough cardiovascular evaluation.",
//     "Undergo a thorough respiratory evaluation.",
//     "Regularly monitor health parameters."
//   ],
//   "parameters": [
//     {
//       "name": "BMI",
//       "value": 17.91,
//       "inference": "Underweight",
//       "color": "#ffbf00",
//       "unit": "Kg/m²",
//       "icon": "https://system.healthatm.com/parameter/1736139934.body-mass-index.png",
//       "id": 4,
//       "is_improvement": true,
//       "concern": "Potential malnutrition; consult a dietitian."
//     },
//     {
//       "name": "Hydration",
//       "value": 30.2,
//       "inference": "Severe dehydrated",
//       "color": "#e60000",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1736140001.daily-hydration.png",
//       "id": 8,
//       "is_improvement": true,
//       "concern": "CRITICAL: Immediate rehydration is necessary."
//     },
//     {
//       "name": "Fat",
//       "value": 11.04,
//       "inference": "Below Average",
//       "color": "#ffbf00",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1736139979.fat.png",
//       "id": 7,
//       "is_improvement": true,
//       "concern": "May indicate malabsorption; consult a doctor/dietitian."
//     },
//        {
//           "name": "",
//           "value": 4.85,
//           "inference": "",
//           "color": "",
//           "unit": "",
//           "icon": "",
//           "id": "",
//           "is_improvement": true,
//           "concern": "Parameter is missing name. "
//         },
//     {
//       "name": "Muscle",
//       "value": 48.46,
//       "inference": "Above Average",
//       "color": "#e60000",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1736139953.muscle.png",
//       "id": 5,
//       "is_improvement": true,
//       "concern": "High Muscle mass could be low, when other parameter are low"
//     },
//     {
//       "name": "Visceral Fat",
//       "value": 3,
//       "inference": "Below Average",
//       "color": "#ffbf00",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1736139985.obesity.png",
//       "id": 32,
//       "is_improvement": true,
//       "concern": "Could be related to low overall fat and nutritional deficiencies."
//     },
//     {
//       "name": "Protein",
//       "value": 8,
//       "inference": "Low Protein",
//       "color": "#ffbf00",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1735903710.1733206120.protein.png",
//       "id": 28,
//       "is_improvement": true,
//       "concern": "May cause of low muscle and malnutrition."
//     },
//     {
//       "name": "Systolic",
//       "value": 120,
//       "inference": "Normotensive",
//       "color": "#6fad48",
//       "unit": "mmhg",
//       "icon": "https://system.healthatm.com/parameter/1736140119.blood-pressure.png",
//       "id": 35,
//       "is_improvement": true,
//       "concern": "Normal"
//     },
//     {
//       "name": "Diastolic",
//       "value": 70,
//       "inference": "Normotensive",
//       "color": "#6fad48",
//       "unit": "mmhg",
//       "icon": "https://system.healthatm.com/parameter/1736140134.oxygen-in-lungs.png",
//       "id": 36,
//       "is_improvement": true,
//       "concern": "Normal"
//     },
//     {
//       "name": "Pulse rate",
//       "value": 120,
//       "inference": "Tachycardia",
//       "color": "#f20707",
//       "unit": "bpm",
//       "icon": "https://system.healthatm.com/parameter/1736140082.heart-rate.png",
//       "id": 34,
//       "is_improvement": true,
//       "concern": "CRITICAL: Requires immediate medical evaluation to determine the cause."
//     },
//     {
//       "name": "Oxygen Saturation",
//       "value": 70,
//       "inference": "Severe Hypoxemia",
//       "color": "#e60000",
//       "unit": "%",
//       "icon": "https://system.healthatm.com/parameter/1736140091.pulse-oximeter.png",
//       "id": 37,
//       "is_improvement": true,
//       "concern": "CRITICAL: Indicates severe respiratory distress; requires immediate oxygen support."
//     },
//     {
//       "name": "Temperature",
//       "value": 100.04,
//       "inference": "Normal",
//       "color": "#6fad48",
//       "unit": "°F",
//       "icon": "https://system.healthatm.com/parameter/1736140063.temperature.png",
//       "id": 33,
//       "is_improvement": false,
//       "concern": "Normal"
//     }
//   ]
// };

// const API_KEY="AIzaSyDl2DvUca6ZQ0e1C9Al5xBvvuoJV2etw3o"
// const HealthReport = () => {
//   const [reportData, setReportData] = useState();
//   const [loading, setLoading] = useState(true);
//   const [reports, setReports] = useState<BasicReportType | null>(null);
//   const [selected, setSelected] = useState<string | undefined>();
//   const {theme} = useTheme();
//   const currentUserData = useSelector(
//     (state: RootState) => state.currentUser.currentUser,
//   );
//   useEffect(() => {
//     getReportData();
//   }, [currentUserData?.profile_id]);

//   // const SummarizeHealthReport = async () => {
//   //   try { 
//   //     // setReportData();
//   //   } catch (error) {
//   //     console.error('Error fetching data:', error);
//   //     // Handle error appropriately (e.g., display an error message)
//   //   } finally {
//   //     // setLoading(false);
//   //   }
//   // };
  

  
//   // const SummarizeHealthReport = async () => {
//   //   if (!reports) return;
  
//   //   try {
//   //     const prompt = `
//   // You are a medical doctor. Based on the following health report, provide:
  
//   // 1. A summary paragraph highlighting overall health condition.
//   // 2. 3-5 medical recommendations.
//   // 3. For each parameter, return the same fields and add a 'concern' field with a medical note.
  
//   // Health Report JSON:
//   // ${JSON.stringify(reports)}
  
//   // Respond in the exact structure of the following format:
//   // {
//   //   "id": <same as input>,
//   //   "healthscore": <same as input>,
//   //   "timeStamp": "<same as input>",
//   //   "summary": "<summary here>",
//   //   "recommendations": ["...", "..."],
//   //   "parameters": [
//   //     {
//   //       "name": "...",
//   //       "value": ...,
//   //       "inference": "...",
//   //       "color": "...",
//   //       "unit": "...",
//   //       "icon": "...",
//   //       "id": ...,
//   //       "is_improvement": true/false,
//   //       "concern": "..."
//   //     },
//   //     ...
//   //   ]
//   // }
//   //     `;
//   //     // https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:${GENERATE_CONTENT_API}?key=${GEMINI_API_KEY}"
     
//   //    let GEMINI_API_KEY=API_KEY
//   //     let MODEL_ID="gemini-1.5-pro"
//   //     let GENERATE_CONTENT_API="streamGenerateContent"
//   //     const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:${GENERATE_CONTENT_API}?key=${GEMINI_API_KEY}`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({
//   //         contents: [{ parts: [{ text: prompt }] }]
//   //       }),
//   //     });
  
//   //     const data = await response.json();
//   //     // console.log("Full API response:", JSON.stringify(data, null, 2));
//   //     // console.log("Response data", data);
//   //     const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
//   //     console.log("generatedText", generatedText)
//   //     if (generatedText) {
//   //       const summarizedReport = JSON.parse(generatedText);
//   //       console.log("summarizedReport",summarizedReport)
//   //       console.log("summarizedReport JSON String",JSON.stringify(summarizedReport))
//   //       // setReportData(summarizedReport);
//   //     } else {
//   //       console.warn("No summary generated.");
//   //     }
//   //   } catch (error) {
//   //     console.error('Error summarizing report:', error);
//   //   }
//   // };
 
//   // const url =`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:streamGenerateContent?key=${API_KEY}`

//   // const SummarizeHealthReport = async () => {
//   //   try {
//   //     if (!reports) return;
  
//   //     // Prepare the detailed prompt for Gemini
//   //     const prompt = `
//   //       Analyze this health report and provide a detailed summary and recommendations in EXACTLY this JSON format:
//   //       {
//   //         "id": original_id_from_data,
//   //         "healthscore": original_healthscore_from_data,
//   //         "timeStamp": original_timestamp_from_data,
//   //         "summary": "Detailed health assessment with priority levels (CRITICAL, WARNING, NORMAL)",
//   //         "recommendations": [
//   //           "Prioritized recommendation 1",
//   //           "Prioritized recommendation 2"
//   //         ],
//   //         "parameters": [
//   //           {
//   //             "name": "Parameter name",
//   //             "value": original_value,
//   //             "inference": "original_inference",
//   //             "color": "original_color",
//   //             "unit": "original_unit",
//   //             "icon": "original_icon",
//   //             "id": "original_id",
//   //             "is_improvement": original_boolean,
//   //             "concern": "Detailed concern based on value and inference"
//   //           }
//   //         ]
//   //       }
  
//   //       Health Report Data to Analyze:
//   //       ${JSON.stringify(reports, null, 2)}
  
//   //       Rules:
//   //       1. Maintain ALL original parameter fields exactly as provided
//   //       2. Add ONLY the "concern" field to each parameter
//   //       3. For concerns:
//   //          - Use "CRITICAL:" prefix for life-threatening issues
//   //          - Use "WARNING:" prefix for serious but not critical issues
//   //          - Be specific about recommended actions
//   //       4. For summary:
//   //          - Start with "CRITICAL:", "WARNING:", or "NORMAL:"
//   //          - List most severe issues first
//   //       5. For recommendations:
//   //          - Order by priority (most critical first)
//   //          - Use ALL CAPS for emergency instructions
//   //          - Be specific and actionable
//   //       6. ONLY respond with valid JSON that matches the exact structure above
//   //     `;
//   //     let GEMINI_API_KEY=API_KEY
//   //     let MODEL_ID="gemini-1.5-pro"
//   //     let GENERATE_CONTENT_API="streamGenerateContent"
//   //     const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:${GENERATE_CONTENT_API}?key=${GEMINI_API_KEY}`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({
//   //         contents: [{ parts: [{ text: prompt }] }]
//   //       }),
//   //     });
//   //     const data = await response.json();
//   //         console.log("Full API response:", JSON.stringify(data, null, 2));
//   //         // console.log("Response data", data);
//   //         const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
//   //         console.log("generatedText", generatedText)
//   //         if (generatedText) {
//   //           const summarizedReport = JSON.parse(generatedText);
//   //           console.log("summarizedReport",summarizedReport)
//   //           console.log("summarizedReport JSON String",JSON.stringify(summarizedReport))
//   //           // setReportData(summarizedReport);
//   //         } else {
//   //           console.warn("No summary generated.");
//   //         }
      

//   //   } catch (error) {
//   //     console.error('Error summarizing health report:', error);
//   //     // Fallback with original data plus minimal analysis
//   //     // setReportData({
//   //     //   ...reports,
//   //     //   summary: "WARNING: Unable to generate full analysis. Showing basic report.",
//   //     //   recommendations: [
//   //     //     "CONSULT WITH A HEALTHCARE PROFESSIONAL",
//   //     //     "Review all parameters carefully"
//   //     //   ],
//   //     //   parameters: reports.parameters.map(param => ({
//   //     //     ...param,
//   //     //     concern: getDefaultConcern(param)
//   //     //   }))
//   //     // });
//   //   }
//   // };
  
//   // Helper to generate default concerns based on parameter values

//   useEffect(() => {
//     if (reports) {

//       SummarizeHealthReport();
//     }
//   }, [reports]);
//   useEffect(() => {
//     // For now, use the dummy response
//     // setReportData(dummyResponse);
//     setLoading(false);
//   }, []);
//   const getReportData = async (): Promise<void> => {
//     try {
//       // setLoading(true);
//       const payload = {
//         profile_id: currentUserData?.profile_id,
//         date: selected,
//       };

//       const token = await getUserToken();
//       const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       const result = response.data;
//       if (!result?.status) {
//         return;
//       }

//       if (result?.status) {
//         setReports(result?.data?.report[0]);
//       }
//     } catch (error) {
    
//       if (error.response && error.response.status) {
//         // console.error('Unauthorized access ATM service:', error.response.data);
//         console.error(
//           'Show Report message error:',
//           error.response.data.message,
//         );
//         // Handle unauthorized access error
//       } else {
//         // console.error('Error Show Report:', error.message);
//         // Handle other errors
//         console.error('Error Show Report:', error);
//       }
//     } finally {
//       // setLoading(false);
//     }
//   };

//   const convertPdfUrlToBase64 = async (url: string) => {
//     try {
//       const localPath = `${RNFS.DocumentDirectoryPath}/temp.pdf`;
//       console.log("localPath",localPath)
//       // Download PDF to local path
//       const downloadResult = await RNFS.downloadFile({
//         fromUrl: url,
//         toFile: localPath,
//       }).promise;
  
//       if (downloadResult.statusCode === 200) {
//         const base64Data = await RNFS.readFile(localPath, 'base64');
//         // console.log("Base64 PDF: ", base64Data);
//         return base64Data;
//       } else {
//         console.error("Download failed: ", downloadResult.statusCode);
//       }
//     } catch (error) {
//       console.error("Error converting PDF to base64: ", error);
//     }
//   };

//   // Gen ai 
//   const ai = new GoogleGenAI({ apiKey: API_KEY})
  
//   // async function SummarizeHealthReport() {
//   //   try {
//   //     console.log("Function is running");
  
//   //     const pdf = await convertPdfUrlToBase64("https://yolo-ecosystem-prd.s3.ap-south-1.amazonaws.com/Wellness%20Checkup1743835821.pdf");
  
//   //     const contents = [
//   //       {
//   //         text: `You are a medical doctor. Based on the following health report, provide:
//   // 1. A summary paragraph highlighting overall health condition.
//   // 2. 3-5 medical recommendations.
//   // 3. For each parameter, return the same fields and add a 'concern' field with a medical note.`,
//   //       },
//   //       {
//   //         inlineData: {
//   //           mimeType: 'application/pdf',
//   //           data: pdf, // This must be a base64 string, not a Promise
//   //         },
//   //       },
//   //     ];
  
//   //     const response = await ai.models.generateContent({
//   //       model: "gemini-1.5-flash",
//   //       contents: contents,
//   //     });
  
//   //     console.log("PDF Data -----------------", response.text);
//   //     setReportData(response.text);
      
//   //     // Process the response text as needed
//   //   } catch (error) {
//   //     console.log("Error", error);
//   //   }
//   // }
//   async function SummarizeHealthReport() {
//     setLoading(true);
//     try {
//       console.log("Function is running");
  
//       const pdf = await convertPdfUrlToBase64(
//         "https://yolo-ecosystem-prd.s3.ap-south-1.amazonaws.com/Wellness%20Checkup1743835821.pdf"
//       );
  
//       const contents = [
//         {
//           text: `You are a medical doctor. Based on the following health report, provide a JSON response like this:
//   {
//     "id": <random number>,
//     "healthscore": <number from 0-100>,
//     "timeStamp": <current date and time>,
//     "summary": "<health summary>",
//     "recommendations": ["rec 1", "rec 2", ...],
//     "parameters": [
//       {
//         "name": "parameter name",
//         "value": value,
//         "inference": "text",
//         "color": "#hex",
//         "unit": "unit",
//         "icon": "url or empty",
//         "id": number or empty,
//         "is_improvement": boolean,
//         "concern": "medical note"
//       }
//     ]
//   }
//   Only respond with pure JSON. No explanations. Use the report below.`,
//         },
//         {
//           inlineData: {
//             mimeType: "application/pdf",
//             data: pdf,
//           },
//         },
//       ];
  
//       const response = await ai.models.generateContent({
//         model: "gemini-1.5-flash",
//         contents: contents,
//       });
  
//       console.log("Raw Gemini Response Text:\n", response.text);
  
//       // Attempt to extract valid JSON from Gemini's response
//       const jsonStartIndex = response?.text.indexOf('{');
//       const jsonEndIndex = response?.text.lastIndexOf('}');
//       const jsonString = response?.text.substring(jsonStartIndex, jsonEndIndex + 1);
  
//       let parsedResponse = null;
//       try {
//         parsedResponse = JSON.parse(jsonString);
//         console.log("Parsed Gemini Response Object:\n", parsedResponse);
//         setReportData(parsedResponse);
//       } catch (jsonErr) {
//         console.error("Failed to parse Gemini response as JSON:", jsonErr);
//       }
  
//     } catch (error) {
//       console.log("Error:", error);
//     } finally{
//       setLoading(false)
//     }
//   }
//   function getHealthColor(healthScore: number): string {
//     if (healthScore >= 80) {
//       return Colors.Malachite;
//     } else if (healthScore >= 70) {
//       return Colors.primary;
//     } else if (healthScore >= 40) {
//       return Colors.Orange;
//     } else {
//       return Colors.Red;
//     }
//   }
  
//   // console.log("Repor--------------t", JSON.stringify(reports));
//   const renderParameterItem = ({ item }) => (
//     <View style={[styles.parameterItem,{ backgroundColor:theme.background,  marginBottom: responsiveHeight(2) ,borderRadius:10}]}>
//       {/* {item.icon ? <Image source={{ uri: item.icon }} style={[styles.icon,{tintColor: item.color}]} /> : null} */}
//       <View>
//         <CustomText style={[styles.parameterName,{color:theme.headingText,}]}>{item.name}</CustomText>
//         <CustomText style={{color:theme.subText}}>Value: {item.value} {item.unit}</CustomText>
//         <CustomText style={{color:theme.subText}}>Inference: {item.inference}</CustomText>
//         {item.concern && (
//           <CustomText style={{ color: item.color }}>Concern: {item.concern}</CustomText>
//         )}
//       </View>
//     </View>
//   );

 
//   // if (loading) {
//   //   return (
//   //     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//   //       <ActivityIndicator size="large" color="#0000ff" />
//   //     </View>
//   //   );
//   // }
//   return (
//     <View style={styles.container}>
//      {
//       loading ? (
//         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//             <LottieView source={LOTTIE.ai_loader} autoPlay loop style={{ height: responsiveHeight(50),width:responsiveHeight(50), }} />
//             <CustomText style={{color:theme.headingText,fontSize:responsiveFontSize(2)}}>Yolo AI is analyzing your report...</CustomText>
//         </View>

//       ):(<>
//       {/* <CustomText style={[styles.title,{color:theme.headingText}]}>Health Report</CustomText> */}
//       {/* <CustomText style={[styles.subtitle,{color:theme.headingText}]}>Report ID: {reportData?.id}</CustomText> */}
  

//       <View className="  py-3 mt-4 justify-center items-center  rounded-lg ">
//             <CircularProgress
//               value={reportData?.healthscore ||0}
//               radius={50}
//               progressValueColor={getHealthColor(reportData?.healthscore)}
//               duration={1200}
//               activeStrokeWidth={10}
//               inActiveStrokeOpacity={0.5}
//               activeStrokeColor={getHealthColor(reportData?.healthscore)} // Set activeStrokeColor using getValueColor
//               title={'Score'}
//               titleColor={getHealthColor(reportData?.healthscore)}
//               titleStyle={{fontWeight: 'bold', fontSize: 10}}
//             />
//           </View>
//           <CustomText style={{fontSize:responsiveFontSize(1.5),textAlign:'center'}}>{formatFullDateAndTime(reportData?.timeStamp)}</CustomText>
//       {/* <Text>Health Score: {reportData?.healthscore}</Text> */}

//     <View className='mt-4'>
//     <CustomText style={styles.criticalSummary}>{reportData?.summary}</CustomText>
//       <CustomText style={[styles.subtitle,{color:theme.headingText}]}>Recommendations:</CustomText>
//       {reportData?.recommendations?.map((recommendation, index) => (
//         <CustomText style={{color:theme.subText}} key={index}>{`\u2022 ${recommendation}`}</CustomText> // Use bullet point
//       ))}

//     </View>
//       <CustomText style={[styles.subtitle,{color:theme.headingText}]}>Health Vitals:</CustomText>
//       <FlatList
//         data={reportData?.parameters}
//         renderItem={renderParameterItem}
//         contentContainerStyle={{ paddingBottom: 20 }}
//         keyExtractor={(item) => String(item?.id)} // Ensure item.id is a string
//       />
//       </>)
//      } 
     
//       {/* {loading ? (
//   <ActivityIndicator />
// ) : (
//   <ScrollView contentContainerStyle={styles.container}>
//     <Text style={styles.summaryTitle}>Health Report Summary</Text>
    
//     <Text style={styles.summaryText}>{reportData}</Text>
//   </ScrollView>
// )} */}
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//     container: {
//       // flex: 1,
//       padding: 20,
//       // backgroundColor: '#fff',
//     },
//     summaryTitle: {
//       fontSize: 18,
//       fontWeight: 'bold',
//       marginBottom: 10,
//     },
//     summaryText: {
//       fontSize: 16,
//       lineHeight: 22,
//     },
//     title: {
//       fontSize: 24,
//       fontWeight: 'bold',
//       marginBottom: 10,
//     },
//     subtitle: {
//       marginTop: 15,
//       fontSize:responsiveFontSize(2.5),
//       fontWeight: 'bold',
//       marginBottom:10,
//     },
//     criticalSummary: {
//       color: 'red',
//       fontWeight: 'bold',
//       marginBottom: 10,
//     },
//     parameterItem: {
//       flexDirection: 'row',
//       padding: 10,
//       borderBottomWidth: 1,
//       // borderBottomColor: '#eee',

//     },
//     parameterName: {
//       fontWeight: 'bold',
//       marginBottom: 5,
      
//     },
//       icon: {
//       width: 30,
//       height: 30,
//       marginRight: 10,
     
//     },
//   });
// export default HealthReport;
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Props = {}

const HealthReport = (props: Props) => {
  return (
    <View>
      <Text>HealthReport</Text>
    </View>
  )
}

export default HealthReport

const styles = StyleSheet.create({})