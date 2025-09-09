import { ImageBackground, ScrollView, StyleSheet, Text, Platform, SafeAreaView, TouchableOpacity, View, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from 'configs/theme/ThemeProvider'
import { BACKGROUND_IMAGE } from 'images/Image/background'
import { responsiveHeight } from 'react-native-responsive-dimensions'
import Header from 'components/Header/Header'
import Voice from '@react-native-voice/voice';
import { GiftedChat, Bubble, InputToolbar, Send } from "react-native-gifted-chat";

// import { GiftedChat, IMessage, Send } from 'react-native-gifted-chat';
import Tts from 'react-native-tts';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { getAnswerFromGpt } from './AiService'
import { Colors } from 'configs'

// import { getAnswerFromGpt } from '../services/OpenAiService';
// import { styles } from '../styles/ChatStyle';
type Props = {}
const initialMessages = [
    {
      _id: 1,
      text: 'Hi there! How can I assist you today?',
      createdAt: new Date(),
      system: true,
      user: { _id: 1 },
    },
  ];
const AIChatBot = (props: Props) => {
    const { theme, isDarkMode } = useTheme();
    const [recording, setRecording] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [result, setResult] = useState('');
    const listPrompt = useRef<any>([]);
    const [aiTyping, setAiTyping] = useState(false);
  
    const onSend = (messages: IMessage[] = []) => {
      const { text } = messages[0];
      setMessages(previousMessages => {
        return GiftedChat.append(previousMessages, messages, Platform.OS !== 'web');
      });
      processTranscription(text);
    };
  
    useEffect(() => {
      Tts.setDefaultLanguage('en_US');
    }, []);
  
    useEffect(() => {
      Voice.onSpeechStart = () => {
        console.log('===speech start');
        setRecording(true);
      };
  
      Voice.onSpeechEnd = () => {
        console.log('===speech end');
        setRecording(false);
      };
  
      Voice.onSpeechError = (e: any) => {
        const errMsg: string = e.error?.message;
  
        if (errMsg.includes('No match')) {
          console.log('You are not speaking!');
        } else {
          console.log(errMsg);
        }
  
        setRecording(false);
      };
  
      Voice.onSpeechResults = (e: any) => {
        const prompt = e.value[0];
        if (!prompt) {
          return;
        }
        setResult(prompt);
      };
  
      setMessages(initialMessages);
  
      return () => {
        Voice.destroy().then(Voice.removeAllListeners);
        Tts.stop();
      };
    }, []);
  
    const stopRecording = async () => {
      try {
        await Voice.stop();
        setRecording(false);
        console.log('== stopRecording');
        if (result) {
          const newMsg = {
            _id: Math.round(Math.random() * 1000000),
            text: result,
            createdAt: new Date(),
            user: {
              _id: 2,
              name: 'User',
            },
          };
  
          const newMessage = [newMsg];
  
          setMessages(previousMessages => {
            return GiftedChat.append(previousMessages, newMessage, Platform.OS !== 'web');
          });
  
          processTranscription(result);
        }
      } catch (error: any) {
        console.log('== eror when stop: ', error);
      }
    };
  
    const startRecording = async () => {
      console.log('== startRecording ');
      setRecording(true);
      Tts.stop();
  
      try {
        await Voice.start('en_US');
      } catch (e) {
        console.error(e);
      }
    };
  
    const readTheAnswer = (message: string) => {
      console.log('tts: ', message);
      Tts.speak(message);
    };
  
    const processTranscription = async (prompt: string) => {
      if (prompt.trim().length > 0) {
        console.log('stt: ', prompt.trim());
        listPrompt.current = [
          ...listPrompt.current,
          {
            role: 'user',
            parts: [
              {
                text: prompt.trim(),
              },
            ],
          },
        ];

        console.log('Sending prompt to AI: ', listPrompt.current);
        setAiTyping(true);
        getAnswerFromGpt(listPrompt.current).then((res: any) => {
          setAiTyping(false);
          console.log('AI response: ', res);
          if (res.success) {
            const newMsg = {
              _id: Math.round(Math.random() * 1000000),
              text: res.data,
              createdAt: new Date(),
              user: {
                _id: 1,
                name: 'Assistant',
              },
            };
  
            const newMessage = [newMsg];
            setMessages(previousMessages => {
              return GiftedChat.append(previousMessages, newMessage, Platform.OS !== 'web');
            });
  
            if (res.data) {
              listPrompt.current = [
                ...listPrompt.current,
                {
                  role: 'model',
                  parts: [
                    {
                      text: res.data.trim(),
                    },
                  ],
                },
              ];
              readTheAnswer(res.data);
            }
          } else {
            console.log('AI response error: ', res.msg);
          }
        }).catch(error => {
          setAiTyping(false);
          console.error('Error fetching AI response: ', error);
        });
      }
    };
  
    const renderSend = (props: any) => {
      return (
        <>
          <Send {...props}>
            <MaterialCommunityIcons name="send" style={styles.buttonSend} color={Colors.primary}/>
          </Send>
          <TouchableOpacity style={styles.buttonMicStyle} onPress={recording ? stopRecording : startRecording}>
            {recording ? (
              <MaterialCommunityIcons name="stop" style={styles.buttonRecordingOff} color={Colors.Red} />
            ) : (
              <MaterialCommunityIcons name="microphone" style={styles.buttonRecordingOn} color={Colors.primary} />
            )}
          </TouchableOpacity>
        </>
      );
    };
  
    const scrollToBottomComponent = () => {
      return <MaterialCommunityIcons name="arrow-down-circle-outline" size={38} color="#10a37f" />;
    };

    const renderInputToolBar = (props) => {
        return (
          <InputToolbar
            {...props}
            containerStyle={{
              borderRadius: 16,
              backgroundColor: theme.background,
              marginHorizontal: 8,
              marginTop: 5,
              borderTopWidth: 0,
              marginBottom: 5,
            }}
            textInputStyle={{
              color: theme.text,
            }}
          />
        );
      };

      const renderBubble = (props) => {
        return (
          <Bubble
            {...props}
            wrapperStyle={{
              left: {
                backgroundColor: "#f2f8fc",
                marginBottom: 5,
                marginTop: 5,
              },
              right: {
                backgroundColor: "#0075FD",
              },
            }}
          />
        );
      };
  
  return (
    <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1,}}
        blurRadius={10}
        className="  ">
        {/* <Header
          title=""
          tintColor={theme.headingText}
          titleColor={theme.headingText}
          borderColor={theme.headingText}
          style={{paddingHorizontal: 16,}}
        /> */}
        <KeyboardAvoidingView 
            style={{ flex: 1 }} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <View style={styles.container}>
                <GiftedChat
                    focusOnInputWhenOpeningKeyboard={true}
                    isTyping={aiTyping}
                    messages={messages}
                    showAvatarForEveryMessage={true}
                    onSend={messages => onSend(messages)}
                    user={{
                        _id: 2,
                        name: 'User',
                        avatar: '',
                    }}
                    showUserAvatar
                    renderUsernameOnMessage={false}
                    renderBubble={renderBubble}
                    renderInputToolbar={renderInputToolBar}
                    alwaysShowSend
                    renderSend={renderSend}
                />
            </View>
        </KeyboardAvoidingView>
        </ImageBackground>
  )
}

export default AIChatBot

const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    buttonSend: {
      fontSize: 20,
      marginBottom: 12,
      marginRight: 10,
    },
    buttonMicStyle: {
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      marginRight: 10,
    },
    buttonRecordingOff: { fontSize: 25 },
    buttonRecordingOn: { fontSize: 25 },
  });