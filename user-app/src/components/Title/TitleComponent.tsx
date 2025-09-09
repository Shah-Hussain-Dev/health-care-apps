import { View, Text } from 'react-native'
import React from 'react'
import Fonts from 'configs/Fonts'
import { responsiveFontSize } from 'react-native-responsive-dimensions'

type Props = {
    title:string
}

const TitleComponent = ({title}: Props) => {
  return (
    <View className="flex-row  items-center mb-1 ">
     <Text className=" font-bold text-slate-700" style={{fontFamily:Fonts.SemiBold,fontSize:responsiveFontSize(2)}}>
           {title}
    </Text>
    </View>
  )
}

export default TitleComponent