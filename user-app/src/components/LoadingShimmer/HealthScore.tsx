import { Colors } from 'configs';
import React from 'react'
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);
const HealthScoreLoader = () => {
  return (
    <View  className=""
    style={{
      marginHorizontal: 20,
      borderRadius: 10,
      overflow: 'hidden',
      marginTop: 20,
      borderColor: Colors.borderColor,
      borderWidth:1,
    }}>
        <View className='flex-row items-center justify-between px-4 pb-4'>
            <View className=''>
            <ShimmerPlaceHolder style={{width: "80%", height:20, borderRadius:5,marginBottom:5}} />
            <ShimmerPlaceHolder style={{width: "95%", height: 20, borderRadius:5,marginBottom:10}} />
            <ShimmerPlaceHolder style={{width: "100%", height: 10, borderRadius:50}} />
            {/* <ShimmerPlaceHolder style={{width: 100, height: 100, borderRadius:50}} />
            <ShimmerPlaceHolder style={{width: 100, height: 100, borderRadius:50}} />
            <ShimmerPlaceHolder style={{width: 100, height: 100, borderRadius:50}} /> */}
            </View>
            <View>
            <ShimmerPlaceHolder style={{width: 100, height: 100, borderRadius:50}} />
            </View>
        </View>
    </View>
  )
}

export default HealthScoreLoader