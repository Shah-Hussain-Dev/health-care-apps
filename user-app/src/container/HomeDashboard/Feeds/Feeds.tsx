import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  useWindowDimensions,
  Text,
  ImageBackground,
  TextInput,
} from 'react-native';
import Header from 'components/Header/Header';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {FlatList} from 'react-native';
import PostCard from './PostCard';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Layout from 'elements/Layout/Layout';
import Loader from 'components/Loader/Loader';
import {Colors, Routes} from 'configs';
import {TouchableOpacity} from 'react-native';
import Animated, {FadeInUp} from 'react-native-reanimated';
import axios from 'axios';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AddIcon from 'react-native-vector-icons/AntDesign';
import Fonts from 'configs/Fonts';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {getItem} from 'utils/localStorage/asynStorage';
import {GET_USER_HEALTH_INTEREST, HEALTH_INTEREST_TAGS} from 'configs/Const';
import {StackNavigation} from 'navigation';
import useCustomHeader from 'hooks/useCustomHeader';
import {CustomText} from 'components/Text/CustomText';
import BlogCard from './BlogCard';
import {BACKGROUND_IMAGE} from 'images/Image/background';

import {useTheme} from 'configs/theme/ThemeProvider';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
type CategoryType = {
  hi_id: string;
  hi_name: string;
  id: number;
};
const Feeds = () => {
  const [posts, setPosts] = useState([]);
  const [oldPostData, setOldPostData] = useState([]);
  const [loading, setLoading] = useState(false);
  const {theme, isDarkMode} = useTheme();
  const {navigate} = useNavigation<StackNavigation>();
  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  //   try {
  //     let token = await getItem('token');
  //     // getting user health interests data from api
  //     const response = await axios.get(GET_USER_HEALTH_INTEREST, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //     let userInterestsTags = response?.data;

  //     // Extract user-selected tag IDs
  //     const userSelectedTagIds = userInterestsTags?.data?.healthInterests?.hi_id
  //       .split(',')
  //       .map((tagId: string) => parseInt(tagId));
  //     //   // getting health tags
  //     const healthInterestTags = await axios.get(HEALTH_INTEREST_TAGS);
  //     let tags = healthInterestTags?.data?.data?.tags;

  //     // // Filter tags based on user-selected tag IDs
  //     const filteredTags = tags?.filter(tag =>
  //       userSelectedTagIds.includes(tag?.hi_id),
  //     );

  //     const allCat = [{hi_id: 1, hi_name: 'All'}, ...filteredTags];
  //     setCategories(allCat);

  //     const commaSeparatedIds = userInterestsTags.data.healthInterests?.hi_id;
  //     const res = await axios.get(
  //       `https://yolohealth.in/wp-json/wp/v2/posts?mediterm=${commaSeparatedIds}&_embed`,
  //     );

  //     const data = await res.data;
  //     console.log("data",res.data)
  //     if (data && data?.length)
  //       if (data && data?.length > 2) {
  //         const limitData = data?.slice(0, 7);
  //         setPosts(data);
  //         setOldPostData(data);
  //       } else {
  //         const res = await axios.get(
  //           `https://yolohealth.in/wp-json/wp/v2/posts?&_embed`,
  //         );
  //         const data = await res.data;
  //         console.log("data",res.data)
  //         const limitData = data?.slice(0, 7);
  //         setPosts(data);
  //         setOldPostData(data);
  //       }
  //   } catch (error) {
  //     // console.error('Error fetching posts:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const getAllPosts = async () => {
    setLoading(true);
    try {
      let token = await getItem('token');
      const response = await axios.get(GET_USER_HEALTH_INTEREST, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      let result = response?.data;
      const healthInterestTags = await axios.get(HEALTH_INTEREST_TAGS);
      let tags = healthInterestTags?.data?.data?.tags;
     const allCat = [{hi_id: 1, hi_name: 'All'}, ...tags];
      setCategories(allCat);



      const commaSeparatedIds = result.data.healthInterests?.hi_id;
      if (commaSeparatedIds) {
        const res = await axios.get(
          `https://yolohealth.in/wp-json/wp/v2/posts?mediterm=${commaSeparatedIds}&_embed`,
        );
        const data = await res.data;
        if (data && data?.length)
          if (data && data?.length > 3) {
            // const limitData = data?.slice(0, 7);
            setPosts(data);
            setOldPostData(data);
          } else {
            const res = await axios.get(
              `https://yolohealth.in/wp-json/wp/v2/posts?&_embed`,
            );
            const data = await res.data;
            // const limitData = data?.slice(0, 7);
            setPosts(data);
            setOldPostData(data);
          }
      } else {
        const res = await axios.get(
          `https://yolohealth.in/wp-json/wp/v2/posts?&_embed`,
        );
        const data = await res.data;
        // const limitData = data?.slice(0, 7);
        setPosts(data);
        setOldPostData(data);
      }
    } catch (error) {
      // console.error('Error fetching posts:', error);
      // console.log("error response",error?.response.data)
    }finally {
      setLoading(false);
    }
  };
  console.log("posts.length",JSON.stringify(posts))

  useFocusEffect(
    useCallback(() => {
      setCategory('All');
      getAllPosts();
    }, []),
  );

  const filterPosts = async (postType: CategoryType) => {
    if (postType.hi_name === 'All') {
      setCategory('All');
      setPosts(oldPostData);
    } else if (category === postType.hi_name) {
      // If the same category is selected again, reset to all posts
      setCategory('');
      setPosts(oldPostData);
    } else {
      // Otherwise, filter posts based on the selected category
      setCategory(postType.hi_name);
      const res = await axios.get(
        `https://yolohealth.in/wp-json/wp/v2/posts?mediterm=${postType?.hi_id}&_embed`,
      );
      const data = await res.data;
      setPosts(data);
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.rendered.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useCustomHeader('Health Feeds');
  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{flex: 1, paddingTop: responsiveHeight(3)}}
      blurRadius={10}
      className=" px-2 ">
      <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
      <View className="px-2">
       
        <View
          style={{
            alignItems: 'flex-start',
          }}>
          <ButtonIconHeader
            title={'Health Feeds'}
            tintColor={theme.headingText}
            titleColor={theme.headingText}
            borderColor={theme.headingText}
          />
        </View>
      </View>
      <View className='px-4 pt-5 ' > 
        <TextInput
          placeholder="Search posts..."
          value={searchQuery}
          placeholderTextColor={theme.headingText}
          onChangeText={setSearchQuery}
          style={{
            height:responsiveHeight(7),
            borderColor: 'gray',
            // borderWidth: 1,
            borderRadius:30,
            paddingHorizontal: 20,
            backgroundColor:theme.background,
            marginBottom: 10,
          }}
        />
        </View>

      <View style={styles.container}>
        <View
          style={{
            width: '100%',
            alignSelf: 'center',
            marginBottom: 10,
            paddingHorizontal: 20,
          }}>
          {categories && categories?.length === 0 ? (
          <View className="flex-row  justify-between items-center w-full">
            <TouchableOpacity
              className={`px-8 py-2 rounded-full   my-2 mx-1 justify-center items-center   bg-[#1b9ed9]
                `}
              style={{elevation: 4}}>
              <Text
                style={{
                  color: Colors.White,
                  lineHeight: responsiveFontSize(2.2),
                  fontFamily: Fonts.Regular,
                  fontSize: responsiveFontSize(1.6),
                }}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigate('Symptoms', {name: 'accounts'})}
              className={`px-4 py-2 rounded-full flex-row  my-2 mx-1 justify-center items-center 
                `}
              style={{borderWidth: 1, borderColor: Colors.Malachite}}>
              <AddIcon
                name="plus"
                color={Colors.Malachite}
                size={responsiveFontSize(2)}
              />
              <Text
                style={{
                  color: Colors.Malachite,
                  lineHeight: responsiveFontSize(2.2),
                  fontFamily: Fonts.Regular,
                  fontSize: responsiveFontSize(1.6),
                  marginLeft: 4,
                }}>
                Add Health Interest{' '}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.length > 1 &&
              categories?.map((item, index) => (
                <TouchableOpacity
                  onPress={() => filterPosts(item)}
                  className={`px-8 py-2 rounded-full   my-2 mx-1 justify-center items-center  ${
                    category === item?.hi_name ? 'bg-[#1b9ed9]' : 'bg-white'
                  }`}
                  key={index}
                  style={{elevation: 4}}>
                  <Text
                    className={`${
                      category === item?.hi_name
                        ? 'text-white font-bold'
                        : 'text-[#1b9ed9]'
                    }`}
                    style={{
                      lineHeight: responsiveFontSize(2.2),
                      fontFamily: Fonts.Regular,
                      fontSize: responsiveFontSize(1.6),
                    }}>
                    {item?.hi_name}
                  </Text>
                </TouchableOpacity>
              ))}
          </ScrollView>
        )}
        </View>
        <View className="flex-1">
          {filteredPosts.length > 0 ? (
            <FlatList
            initialNumToRender={8}
              showsVerticalScrollIndicator={false}
              data={filteredPosts}
              keyExtractor={item => item.id.toString()}
              renderItem={({item, index}) => (
                <Animated.View
                  entering={FadeInUp.duration(1000)
                    .delay(index * 20)
                    .springify()}
                  key={index}
                  style={{marginBottom: index === filteredPosts.length - 1 ? 100 : 0}}>
                  <BlogCard title={item?.title.rendered} data={item} />
                </Animated.View>
              )}
            />
          ) : (
            <View style={styles.dataNotFoundContainer}>
              <CustomText
                variant="normal"
                fontWeight="semibold"
                style={{color: Colors.Red, fontSize: responsiveFontSize(2)}}>
                No Posts Found
              </CustomText>
            </View>
          )}

          <Loader loading={loading} />
        </View>
      </View>
    </ImageBackground>
  );
};

export default Feeds;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  dataNotFoundContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    marginTop: responsiveHeight(-5),
  },
  bottomCard: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    elevation: 3,
    padding: 10,
    alignSelf: 'center',
  },
  crossButton: {
    position: 'absolute',
    top: -20,
    right: -10,
    zIndex: 99,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readMore: {
    marginLeft: 10,
    marginTop: 5,
    backgroundColor: Colors.secondary,
    padding: 5,
    borderRadius: 5,
    elevation: 3,
  },
});
