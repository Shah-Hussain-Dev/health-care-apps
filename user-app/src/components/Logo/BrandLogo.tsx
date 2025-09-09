import { IMAGE } from 'images/Image'
import React from 'react'
import { Image, StyleSheet, View } from 'react-native'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'

type Props = {}

const BrandLogo = (props: Props) => {
  return (
    <View  style={styles.logoContainer}>
        {/* <Image source={IMAGE.appLogo} style={{width:responsiveWidth(50),height:responsiveHeight(10),resizeMode:'contain'}} /> */}
        {/* <Image source={IMAGE.logoWhite} style={{width:responsiveWidth(50),height:responsiveHeight(10),resizeMode:'contain'}} /> */}
        </View>
  )
}

export default BrandLogo

const styles = StyleSheet.create({
    logoContainer:{
        height:responsiveWidth(20),
        marginTop:responsiveHeight(10),
        width:"100%",
        alignItems:'center',
        // flexDirection:'row',
        justifyContent:'center'
      },
})