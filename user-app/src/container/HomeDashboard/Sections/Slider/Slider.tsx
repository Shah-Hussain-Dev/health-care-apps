import { View } from 'react-native'
import React, { memo, useEffect, useState } from 'react'
import { BANNER_IMAGES, bannerImages } from 'configs/Const'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { Colors } from  'configs';
import { SliderBox } from 'react-native-image-slider-box';
import { useTheme } from 'configs/theme/ThemeProvider';
import axios from 'axios';
export interface IBannerType {
  id:                 number;
  title:              string;
  banner_category_id: number;
  banner_image:       string;
  status:             string;
  created_at:         Date;
  updated_at:         Date;
  category:           Category;
}

export interface Category {
  id:         number;
  name:       string;
  created_at: Date;
  updated_at: Date;
}

const HeroSlider = ( ) => {
  const {theme} = useTheme();
  const [banner,setBanner] = useState<IBannerType[]>([]);
  useEffect(()=>{
    const getBannerImages =async ()=>{
      try {
        const {data}  = await axios(BANNER_IMAGES);
        if(data.status){
          let filterData  = data.data.map(item=>item.banner_image)
          setBanner(filterData)
        }
      } catch (error) {
        console.log("Error getting banner", error)
      }
    }
    getBannerImages()
  },[])
  // const bannerImageData = banner?.length > 0 ? banner : bannerImages
  // console.log("banner",banner)
  return ( 
    <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop:responsiveHeight(3),
      // marginBottom:responsiveHeight(2),
    }}>
    <SliderBox
      images={banner}
      sliderBoxHeight={responsiveHeight(20)}
      circleLoop={true}
      autoplay={true}
      // autoplayInterval={4000}
      imageLoadingColor={theme.glassBackground}
      inactiveDotColor={Colors.Black68}
      dotColor={Colors.primary}
      ImageComponentStyle={{borderRadius: 10,width:responsiveWidth(95)}}
    />
  </View>
  )
}

export default memo(HeroSlider)
