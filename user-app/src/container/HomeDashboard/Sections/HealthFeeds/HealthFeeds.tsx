import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {memo, useEffect, useMemo, useState} from 'react';
import axios from 'axios';
import {Colors, Routes} from 'configs';
import {GET_USER_HEALTH_INTEREST} from 'configs/Const';
import Fonts from 'configs/Fonts';
import index from 'container/MedicalServices';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {getItem} from 'utils/localStorage/asynStorage';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from 'navigation';
import useLoadTheme from 'hooks/useLoadTheme';
import {CustomText} from 'components/Text/CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from 'configs/theme/ThemeProvider';
const HealthFeeds = () => {
  const isCarousel = React.useRef(null);

  const [posts, setPosts] = useState([]);
  const {theme,isDarkMode} = useTheme();
  const {navigate} = useNavigation<StackNavigation>();
  const [index, setIndex] = React.useState<number>(0);
  const getAllPosts = async () => {
    try {
      let token = await getItem('token');
      const response = await axios.get(GET_USER_HEALTH_INTEREST, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      let result = response?.data;

      const commaSeparatedIds = result.data.healthInterests?.hi_id;
      if (commaSeparatedIds) {
        const res = await axios.get(
          `https://yolohealth.in/wp-json/wp/v2/posts?mediterm=${commaSeparatedIds}&_embed`,
        );
        const data = await res.data;
        if (data && data?.length)
          if (data && data?.length > 3) {
            const limitData = data?.slice(0, 7);
            setPosts(limitData);
          } else {
            const res = await axios.get(
              `https://yolohealth.in/wp-json/wp/v2/posts?&_embed`,
            );
            const data = await res.data;
            const limitData = data?.slice(0, 7);
            setPosts(limitData);
          }
      } else {
        const res = await axios.get(
          `https://yolohealth.in/wp-json/wp/v2/posts?&_embed`,
        );
        const data = await res.data;
        const limitData = data?.slice(0, 7);
        setPosts(limitData);
      }
    } catch (error) {
      // console.error('Error fetching posts:', error);
      // console.log("error response",error?.response.data)
    }
  };

  useEffect(() => {
    getAllPosts();
  }, []);

  const renderCarouselItem = useMemo(
    () =>
      ({item, index}:{item:any,index:number}) => {
        const sourceUrl =
          item?._embedded?.['wp:featuredmedia']?.[0]?.source_url !== null &&
          item?._embedded?.['wp:featuredmedia']?.[0]?.source_url
            ? item?._embedded?.['wp:featuredmedia']?.[0]?.source_url
            : 'https://static.toiimg.com/thumb/msid-96339961,width-960,height-1280,resizemode-6.cms';

        return (
          <Pressable

            onPress={() => navigate('FeedsDetails', {data: item})}
            className={` self-center mt-4`}
            style={{
              borderRadius: 10,
              // borderWidth: 1,
              // borderColor: isDarkMode ? Colors.Gray :'transparent',
              
            }}>
            <View
              style={{
                height: responsiveHeight(30),
                width: responsiveWidth(70),
              }}>
              <Image
                style={{
                  width: '100%',
                  height: '100%',
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
                resizeMode="cover"
                source={{
                  uri:
                    sourceUrl !== null
                      ? sourceUrl
                      : 'https://static.toiimg.com/thumb/msid-96339961,width-960,height-1280,resizemode-6.cms',
                }}
              />
            </View>
            <View
              className={`px-3 py-4  `}
              style={{
                borderBottomRightRadius: 10,
                borderBottomLeftRadius: 10,
                width: responsiveWidth(70),
                height: responsiveHeight(10),
                backgroundColor:Colors.borderColor
              }}>
              <Text
                numberOfLines={2}
                style={{
                  fontSize: responsiveFontSize(1.6),
                  fontFamily: Fonts.SemiBold,
                  color:Colors.primary,
                }}>
                {item?.title.rendered}
              </Text>
            </View>
          </Pressable>
        );
      },
    [],
  );

  const SLIDER_WIDTH = Dimensions.get('screen').width;
  const ITEM_WIDTH = Math.round(SLIDER_WIDTH * 0.7);
  const activeDotOffset = (SLIDER_WIDTH - ITEM_WIDTH) / 2;
  // Set initial first item index to the middle of the data array
  const initialFirstItemIndex = Math.floor(posts.length / 2);

  useEffect(() => {
    // Set the active dot index to match the initial first item
    setIndex(initialFirstItemIndex);
  }, [initialFirstItemIndex]);

  if (!posts.length || !posts) {
    return null;
  }
  return (
    <View>
      {posts.length !== 0 ? (
        <View className="flex-row  justify-between items-center  mx-4 " style={{marginTop:responsiveHeight(3)}}>
          <View className="flex-row gap-2 items-center   ">
            <Text
              className="text-lg"
              style={{
                fontFamily: Fonts.SemiBold,
                color:theme.headingText,
                fontSize: responsiveFontSize(2),
              }}>
              Health Feeds
            </Text>
          </View>
          <Pressable
            onPress={() => navigate('Feeds')}
            className="flex-row items-center gap-1">
            <CustomText
              style={{
                color: Colors.BlueCrayola,
                fontSize: responsiveFontSize(1.5),
                lineHeight: responsiveFontSize(2),
              }}>
              See All
            </CustomText>
            <Ionicons
              name="chevron-forward-circle"
              color={Colors.BlueCrayola}
              size={responsiveFontSize(2.5)}
            />
          </Pressable>
        </View>
      ) : null}

      <View>
        <Carousel
          layout={'default'}
          layoutCardOffset={4}
          ref={isCarousel}
          data={posts}
          renderItem={renderCarouselItem}
          sliderWidth={SLIDER_WIDTH}
          itemWidth={ITEM_WIDTH}
          onSnapToItem={(index:number) => setIndex(index)}
          useScrollView={true}
          firstItem={initialFirstItemIndex}
        />
        <Pagination
          dotsLength={posts.length}
          activeDotIndex={index}
          carouselRef={isCarousel}
          dotStyle={{
            width: 10,
            height: 10,
            borderRadius: 5,
            marginHorizontal: 0,
            marginBottom: 0,
            backgroundColor: Colors.BlueCrayola
          }}
          inactiveDotScale={0.6}
          tappableDots={true}
          activeDotOffset={{x: activeDotOffset, y: 0}}
        />
      </View>
    </View>
  );
};

export default memo(HealthFeeds);
