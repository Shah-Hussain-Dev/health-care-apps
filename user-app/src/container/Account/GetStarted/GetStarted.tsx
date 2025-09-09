import {BackHandler, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {CustomText} from 'components/Text/CustomText';
import useLoadTheme from 'hooks/useLoadTheme';
import {
    responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { IMAGE } from 'images/Image';
import { Colors } from 'configs';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigation } from 'navigation';

type Props = {};

const GetStarted = (props: Props) => {
  const [theme] = useLoadTheme();
  const navigation = useNavigation<StackNavigation>();
  const route = useRoute();

  const currentRouteName: string = route.name;
  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        const currentRoute: string[] = navigation.getState().routeNames;
        if (currentRoute.includes(currentRouteName)) {
          // Custom behavior for the Home screen
          return true;
        } else {
          // Default behavior for other screens
          return false;
        }
      };
      // Add the back button listener only when the Home screen is focused
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButton,
      );

      // Remove the back button listener when leaving the Home screen
      return () => backHandler.remove();
    }, [navigation]),
  );
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.containerStyle}>
     <View className='flex-1  items-center justify-center' style={{marginBottom:responsiveHeight(8)}}>
     <View className=' items-center' >
        {theme?.brandLogo ?  <Image
          source={theme?.brandLogo}
          resizeMode="contain"
          // tintColor={Colors.White}
          style={{width: responsiveWidth(40), height:responsiveHeight(10) }}
        /> : null}
       
      </View>
      <View className='px-3'>
        <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(2.5),textAlign:'center',marginTop:responsiveHeight(2)}}>
            All your employee benefits in one place
        </CustomText>
      </View>
      <View style={{height: responsiveHeight(50), justifyContent: 'center',}}>
        <Image
          source={IMAGE.starter_1}
          resizeMode="contain"
          // tintColor={Colors.White}
          style={{width: responsiveWidth(80), height: '100%'}}
        />
      </View>
      <TouchableOpacity onPress={()=>navigation.navigate("PermissionScreen")}  className=' py-3 ' style={{backgroundColor:theme?.primaryColor,width:responsiveWidth(60),borderRadius:responsiveWidth(30),}}>
      <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(2),textAlign:'center',color:Colors.White}}>
            Get Started
        </CustomText>
      </TouchableOpacity>
     </View>
    </ScrollView>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  containerStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    flex:1,
  },
});
