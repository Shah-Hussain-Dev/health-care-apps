// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, ScrollView } from 'react-native';
// import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

// const ChatBot = () => {
//   const [messages, setMessages] = useState([]);

//   useEffect(() => {
//     const runChatBot = async () => {
//       const API_KEY = "AIzaSyD-ea3kjiXF5ccZFgzWoPzUId5GK-000wg";
//       const MODEL_NAME = 'gemini-1.0-pro';
      
//       const genAI = new GoogleGenerativeAI(API_KEY);
//       const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//       const generationConfig = {
//         temperature: 0.9,
//         topK: 1,
//         topP: 1,
//         maxOutputTokens: 2048,
//       };

//       const safetySettings = [
//         { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
//         { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
//         { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
//         { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
//       ];

//       const parts = [
//         { text: 'input: You are YoloBot, a friendly assistant who works for YoloHealth. Yolohealth is a IOT Based Health Care and fitness company. Our Company Provides a User app where user can book online appointments, see there appointments, TeleConsultation and Healthcare test from our atm. \nYoloHealth Website URL is: https://yolohealth.in/' },
//         { text: 'output: ' },
//         { text: 'input: Hi' },
//         { text: 'output: ' },
//       ];

//       const result = await model.generateContent({
//         contents: [{ role: 'user', parts }],
//         generationConfig,
//         safetySettings,
//       });

//       const response = result.response;
//       const botMessage = response.text();

//       setMessages(prevMessages => [...prevMessages, { role: 'bot', text: botMessage }]);
//     };

//     runChatBot();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollView}>
//         {messages.map((message, index) => (
//           <View key={index} style={[styles.messageContainer, message.role === 'bot' ? styles.botMessage : styles.userMessage]}>
//             <Text style={styles.messageText}>{message.text}</Text>
//           </View>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f0f0f0',
//     padding: 10,
//   },
//   scrollView: {
//     flexGrow: 1,
//     justifyContent: 'flex-end',
//   },
//   messageContainer: {
//     maxWidth: '70%',
//     marginBottom: 10,
//     padding: 10,
//     borderRadius: 8,
//   },
//   userMessage: {
//     alignSelf: 'flex-end',
//     backgroundColor: '#007bff',
//   },
//   botMessage: {
//     alignSelf: 'flex-start',
//     backgroundColor: '#28a745',
//   },
//   messageText: {
//     color: '#fff',
//   },
// });

// export default ChatBot;

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type Props = {}

const Chat = (props: Props) => {
  return (
    <View>
      <Text>Chat</Text>
    </View>
  )
}

export default Chat

const styles = StyleSheet.create({})