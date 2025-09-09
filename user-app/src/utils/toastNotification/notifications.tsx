import { Colors } from 'configs';

import React from 'react';

import { Text, TextStyle, View, ViewStyle } from 'react-native';
import CrossIcon from 'react-native-vector-icons/Entypo';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import scale from 'utils/scale';


export const showNotification = (msgType:string,msg1:string,msg2:string)=>{
    Toast.show({
        type: msgType,
        text1: msg1,
        text2: msg2     
      });
}

export const toastContainerError:ViewStyle ={
  height: "auto",
  width: responsiveWidth(86),
  backgroundColor: '#fff',
  elevation: 4,
  padding: 10,
  borderRadius: 8,
  alignItems: 'center',
  flexDirection: 'row',
  // position:'absolute',
  // top:-10,
  zIndex:1,
  borderLeftWidth: 5,
  borderLeftColor: 'red',
}
export const toastContainerInfo:ViewStyle ={
  height: "auto",
  width: responsiveWidth(86),
  backgroundColor: '#fff',
  elevation: 4,
  paddingVertical: 10,
  paddingLeft: 15,
  paddingRight:20 ,
  borderRadius: 8,
  alignItems: 'center',
  flexDirection: 'row',
  // position:'absolute',
  // top:-10,
  zIndex:1,
  borderLeftWidth: 5,
  borderLeftColor: Colors.Warning,
}
export const toastContainerSuccess:ViewStyle= {
  height: "auto",
  width: responsiveWidth(86),
  backgroundColor: '#fff',
  elevation: 4,
  paddingVertical: 10,
  paddingLeft: 15,
  paddingRight:20 ,
  borderRadius: 8,
  alignItems: 'center',
  flexDirection: 'row',
  // zIndex:1,
  borderLeftWidth: 5,
  borderLeftColor: 'green',
}

export const toastError:TextStyle={  
  fontSize: responsiveFontSize(1.4),
  color: 'red',
  fontWeight: 'bold',
  marginRight: 4, }
export const toastWarning:TextStyle={  
  fontSize: responsiveFontSize(1.4),
  color: Colors.Warning,
  fontWeight: 'bold',
  marginRight: 4, }
export const toastSuccess:TextStyle={ fontSize: responsiveFontSize(1.4),
  color: 'green',
  fontWeight: 'bold',
  marginRight: 4,}
export const toastMsg1:TextStyle= { fontSize: 16, fontWeight: 'bold',color:Colors.Gray }

export const getToastConfig = ()=>{
   const toastConfig = {
    success: (msg: any) => {
      return (
        <View style={toastContainerSuccess}>
        <CheckIcon name="checkcircle" size={25} color="green" />
        <View style={{marginLeft: 10}}>
          <Text style={toastMsg1}>{msg.text1}</Text>
          <Text style={toastSuccess}>{msg.text2}</Text>
        </View>
      </View>
      )
    },
    error: (msg: any) => {
      return (
        <View style={toastContainerError}>
          <CrossIcon name="circle-with-cross" size={25} color="red" />
          <View style={{marginLeft: 10}}>
            <Text style={toastMsg1}>{msg.text1}</Text>
            <Text style={toastError}>{msg.text2}</Text>
          </View>
        </View>
      )
    },
    info: (msg: any) => {
      return (
        <View style={toastContainerInfo}>
          <CrossIcon name="circle-with-cross" size={25} color={Colors.Warning}/>
          <View style={{marginLeft: 10}}>
            <Text style={toastMsg1}>{msg.text1}</Text>
            <Text style={toastWarning}>{msg.text2}</Text>
          </View>
        </View>
      )
    }
  }
  return toastConfig
}

