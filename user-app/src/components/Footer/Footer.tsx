import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CustomText } from 'components/Text/CustomText'
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions'
import { Colors } from 'configs'
import { useTheme } from 'configs/theme/ThemeProvider'
import { getVersion } from 'react-native-device-info'

type Props = {}

const Footer = (props: Props) => {
    const {theme,isDarkMode} = useTheme()
     const appVersion = getVersion()
  return (
    <View className='pl-3 ' style={{paddingBottom:responsiveHeight(5)}}>
     <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(3),opacity:1,color:isDarkMode ? Colors.primary:Colors.Gray}}>
     Reimagining {"\n"}Digital Healthcare
     </CustomText>
     <CustomText  fontWeight='semibold'  style={{fontSize:responsiveFontSize(1.5),color:theme.headingText,opacity:0.7}}>
    - Powered By<CustomText fontWeight='semibold' style={{color:Colors.primary}}> Yolo</CustomText > 
      <CustomText fontWeight='semibold' style={{color:Colors.secondary}}>
     Health
     </CustomText>
     </CustomText>
     <CustomText  fontWeight='semibold' style={{color:theme.headingText,opacity:0.7,fontSize:responsiveFontSize(1.4)}}>
      App Version {appVersion}
     </CustomText>
    </View>
  )
}

export default Footer

const styles = StyleSheet.create({})