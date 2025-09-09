import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {smoothShadow} from 'configs/Const';
import Fonts from 'configs/Fonts';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import moment from 'moment';
import {TrashIcon} from 'react-native-heroicons/solid';
import {useDispatch} from 'react-redux';
import {deleteFoodLog} from 'redux/reducers/foodLogsSlice';
import {Meal, MealTiming} from 'type/nutritionType';
import {formatTime, formatTimeToAMPM} from 'utils/time/formatTime';
import {ScrollView} from 'react-native-gesture-handler';
import { CustomText } from 'components/Text/CustomText';
type NutritionProps = {
  item: MealTiming;
};

const NutritionAccordion = ({item}: NutritionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const ITEM_HEIGHT = responsiveHeight(15);
  const dispatch = useDispatch();

  const translateY = useSharedValue(0);
  const accordionHeight = useSharedValue(0);

  const toggleAccordion = () => {
    if(!item.data.length) return;
    // if (isOpen) {
    //   translateY.value = withSpring(0);
    //   accordionHeight.value = withTiming(0);
    // } else {
    //   translateY.value = withSpring(1);
    //   // Calculate the total height of items dynamically
    //   const totalItemHeight = item?.data.length * ITEM_HEIGHT; // Replace ITEM_HEIGHT with the actual height of each item
    //   accordionHeight.value = withTiming(totalItemHeight);
    // }

    setIsOpen(!isOpen);
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height:isOpen ?  accordionHeight.value +10 : accordionHeight.value,
    };
  });

  const getRelativeTime = (timestamp: string) => {
    const now = moment();
    const currentDateFormat = 'YYYY-MM-DD';
    const updatedAt = moment(
      `${now.format(currentDateFormat)} ${timestamp}`,
      'YYYY-MM-DD HH:mm:ss',
    );
    const diffInSeconds = now.diff(updatedAt, 'seconds');

    if (diffInSeconds < 60) {
      return 'Updated a few seconds ago';
    } else if (diffInSeconds < 3600) {
      const diffInMinutes = now.diff(updatedAt, 'minutes');
      return `Updated ${diffInMinutes} ${
        diffInMinutes === 1 ? 'minute' : 'minutes'
      } ago`;
    } else {
      return `Updated ${updatedAt.fromNow()}`;
    }
  };

  const totalCal = item.data.reduce(
    (a, b) => a + Number(b.nutrition.calories),
    0,
  );

  return (
    <View
      style={[
        styles.container,
        item?.id === 1 && {borderTopRightRadius: 20, borderTopLeftRadius: 20},
      ]}
      className="bg-white pt-6 pb-3 px-4">
      <TouchableOpacity
        onPress={toggleAccordion}
        className="flex-row items-center justify-between pb-3">
        <View className="flex-row items-center gap-x-2">
          <Image
            source={{uri: item.icon}}
            style={{height: 50, width: 70, resizeMode: 'contain'}}
          />
          <View>
            <CustomText variant='para' fontWeight='semibold'
              style={{
                fontSize: responsiveFontSize(2),
                fontFamily: Fonts.SemiBold,
                color: Colors.Dark,
              }}>
              {item?.title}
            </CustomText>
          </View>
        </View>
        <TouchableOpacity onPress={toggleAccordion}>
          {item.data.length ? (
            <View
              className={`h-[40px] w-[40px] items-center justify-center  rounded-full shadow-2xl bg-white`}
              style={{...smoothShadow}}>
              <CustomText variant='para' fontWeight='regular'
                style={{
                  color: Colors.Dark,
                  fontSize: responsiveFontSize(1.5),
                  textAlign: 'center',
                }}>
                {isOpen ? '➖' : '➕'}
              </CustomText>
            </View>
          ) : null}
        </TouchableOpacity>
      </TouchableOpacity>
                {isOpen && 
      <ScrollView scrollEnabled showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[{overflow: 'hidden'}]}
          className="mt-2 ">
          {item?.data && item.data.length ? (
            item?.data.map((item: Meal, dataIndex: number, arr) => (
              <View
                key={dataIndex}
                className="mb-3 "
                style={{
                  // height:responsiveHeight(10),
                  height: 'auto',
                  borderWidth: 1,
                  minHeight:'auto',
                  borderColor: Colors.borderColor,
                  borderRadius: 10,
                  marginBottom:10
                }}>
                <View
                  className="py-3 px-3 flex-row  bg-slate-100 items-center justify-between "
                  style={{
                    borderBottomWidth: 1,
                    borderColor: Colors.borderColor,
                    borderTopRightRadius: 10,
                    borderTopLeftRadius: 10,
                  }}>
                  <CustomText variant='para' fontWeight='regular' className=" text-slate-500 text-xs">
                    {getRelativeTime(item?.timeStamp)}
                  </CustomText>
                  <CustomText variant='para' fontWeight='regular' className=" text-red-500 font-bold text-xs">
                    {formatTimeToAMPM(item?.timeStamp)}
                  </CustomText>
                  {/* <TouchableOpacity onPress={()=>console.log(item.n_id)}>
           <TrashIcon size={20} color={Colors.Orange} />
      
           </TouchableOpacity> */}
                </View>
                <View className="py-4 px-3  flex-row justify-between items-center">
                <CustomText variant='para' fontWeight='regular'
                    className="text-blue-600 flex-1"
                    style={{fontSize: responsiveFontSize(1.6)}}>
                    {item?.name}
                   
             
                  </CustomText>
                 <View className=' bg-emerald-300 py-1 ml-1 px-2 rounded-full'>
                 <CustomText variant='para' fontWeight='regular'
                    className="text-emerald-700 "
                    style={{fontSize: responsiveFontSize(1.5)}}>
                    {Math.floor(item?.nutrition?.calories)} Cals
                  </CustomText>
                 </View>
                </View>
              </View>
            ))
          ) : (
            <View>
              <Text>No Data Found</Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>}
    </View>
  );
};

export default NutritionAccordion;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    ...smoothShadow,
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
});
