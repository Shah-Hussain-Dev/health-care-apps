import { IMAGES } from '@/assets';
import * as SplashScreen from 'expo-splash-screen';
import { Image, StyleSheet, View } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function IndexScreen() {
    const insets = useSafeAreaInsets();

  // useEffect(() => {
  //   // Redirect to onboarding on app start
  //   router.replace('/onboarding');
  // }, []);

  return    (
    <SafeAreaView style={[styles.container,{ paddingBottom: insets.bottom}]}>
    <View style={styles.main} >
      <Image source={IMAGES.yolohealthlogo} style={{height:responsiveHeight(10),width:"100%",objectFit:'contain'}}/>
    </View>
  </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
    // backgroundColor: '#2563EB',
  },
  main:{

   justifyContent:'center',
    alignItems:'center',
    width:'100%',
    height:'auto'
  }
});