import {ImageBackground, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View, Image} from 'react-native'
import React, {useState} from 'react'
import {useRoute} from '@react-navigation/native'
import Fonts from 'configs/Fonts'
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader'
import {responsiveFontSize, responsiveHeight, responsiveWidth} from 'react-native-responsive-dimensions'
import {Colors} from 'configs'
import {Title} from 'react-native-paper'
import RenderHtml from 'react-native-render-html';
import useCustomHeader from 'hooks/useCustomHeader'
import {BACKGROUND_IMAGE} from 'images/Image/background'
import {useTheme} from 'configs/theme/ThemeProvider'
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar'

type Props = {}

const FeedsDetails = (props: Props) => {
    const {params} = useRoute();
    const data = params?.data
  const {isDarkMode,theme} = useTheme();
    const [isBlurred, setIsBlurred] = useState(false);
  
    useCustomHeader("Health Feed Details");
    const renderersProps = {
      p: {
        style: { color: Colors.Red }, // Change color as needed
      },
      img: {
        // Custom renderer for images
        render: (htmlAttributes: any) => {
          console.log("htmlAttributes",JSON.
          stringify(htmlAttributes.src)
          )
          return (
            <Image
              source={{ uri: htmlAttributes.src }}
              style={{ width: '100%', height: undefined, aspectRatio: 1 }} // Adjust as needed
              resizeMode="contain"
            />
          );
        },
      },
      // Add more custom renderers for other HTML elements as needed
    };
      const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offsetY = event.nativeEvent.contentOffset.y;
        setIsBlurred(offsetY > 0);
      };

      // console.log("Render",JSON.stringify(data?.content?.rendered))
  return (
    <ImageBackground
            source={
              isDarkMode
                ? BACKGROUND_IMAGE.bg_full_black
                : BACKGROUND_IMAGE.light_b_1
            }
            style={{flex: 1, }}
            blurRadius={10}
            className=" px-2 pt-4">

              <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
              <View className="px-2 py-4 ">
          <View
            style={{
              alignItems: 'flex-start',
            }}>
            <ButtonIconHeader
              title={'Health Feeds Details'}
              tintColor={theme.headingText}
              titleColor={theme.headingText}
              borderColor={theme.headingText}
            />
          </View>
        </View>
    <ScrollView onScroll={handleScroll} showsVerticalScrollIndicator={false} style={{width: '100%',backgroundColor:'transparent',paddingBottom:responsiveHeight(5)}}>
              {data && (
                <View className='px-4 pt-3 pb-8'>
                   <Title
                      style={{
                        fontSize:responsiveFontSize(1.7),
                        lineHeight:responsiveFontSize(2.5),
                        fontFamily: Fonts.Regular,
                        color: theme.headingText,
                      }}>
                      {data?.title?.rendered}
                    </Title>
                  <RenderHtml
                      contentWidth={responsiveWidth(90)}
                      source={{html: data?.content?.rendered}}
                      renderersProps={renderersProps}
                      tagsStyles={{
                        body: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(1.7),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        
                        img:{
                          borderRadius:responsiveWidth(2),
                        },
                        a:{
                          color:Colors.primary,
                          fontSize:responsiveFontSize(1.7),
                          // lineHeight:responsiveFontSize(2.5),
                          fontFamily:Fonts.Regular
                        },
                        h1: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(2),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,  
                        },
                        h2: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(2),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        h3: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(2),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        h4: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(2),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        h5: {
                          color: theme.headingText,
                          fontSize: responsiveFontSize(2),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        p: {
                          color: theme.text,
                          fontSize: responsiveFontSize(1.7),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        li: {
                          color: theme.text,
                          fontSize: responsiveFontSize(1.7),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                        span: {
                          color: theme.subText,
                          fontSize: responsiveFontSize(1.5),
                          // lineHeight: responsiveFontSize(2.5),
                          fontFamily: Fonts.Regular,
                        },
                      }} 
                    />
                </View>
              )}
            </ScrollView>
            </ImageBackground>
  )
}

export default FeedsDetails

