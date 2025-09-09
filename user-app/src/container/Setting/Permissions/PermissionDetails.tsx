import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native'
import { responsiveFontSize } from 'react-native-responsive-dimensions';


const PermissionDetails = () => {
    const {params:{item}} = useRoute();
  return (
    <View className='px-3 py-4 bg-white flex-1'>
    <View>
    <Text className='text-slate-800 font-bold text-center' style={{fontSize:responsiveFontSize(2)}}>Permission Request  {item.name}</Text>
    </View>
    <View>
    <Text  className='text-slate-800 mt-2' style={{fontSize:responsiveFontSize(1.8)}}>{item.title}</Text>
    <Text  className='text-slate-500 mt-2 mb-2' style={{fontSize:responsiveFontSize(1.6),lineHeight:17}}>{item.description}</Text>                                   
    <Text  className='text-slate-800' style={{fontSize:responsiveFontSize(1.8)}} >{item.title2}</Text>                                   
    <Text className='text-slate-500 mt-2 mb-2' style={{fontSize:responsiveFontSize(1.6),lineHeight:17}}  >{item.description2}</Text>                                   
    </View>
    </View>
  )
}

export default PermissionDetails

const styles = StyleSheet.create({})