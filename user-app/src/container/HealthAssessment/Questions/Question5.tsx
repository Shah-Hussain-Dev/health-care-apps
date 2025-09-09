import {Image, Pressable, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {QuestionAnswerProps} from './types/QuestionTypes';
import {CustomText} from 'components/Text/CustomText';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MinusIcon, PlusIcon} from 'react-native-heroicons/solid';
import FontIcon from "react-native-vector-icons/FontAwesome5";
import {Colors} from 'configs';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';
import { ICON } from 'images/Icon';
import { useTheme } from 'configs/theme/ThemeProvider';
import FastImage from 'react-native-fast-image';

const bloodTypesTabs = [
  {
    id: 1,
    title: 'A',
  },
  {
    id: 2,
    title: 'B',
  },
  {
    id: 3,
    title: 'AB',
  },
  {
    id: 4,
    title: 'O',
  },
];

const Question5 = ({question}: QuestionAnswerProps) => {
  const [activeTab, setActiveTab] = useState('');
  const [bloodType, setBloodType] = useState('positive');
  const dispatch = useDispatch();
  const {theme} = useTheme();
  const handleAnswer = (item: string) => {
      setBloodType(item);
      let bloodGroup = activeTab +" "+ item;
      dispatch(setAnswer({ question_id: question.id, answers_id: bloodGroup, type: "input" }));
    };

  const handleActiveTab = (item: string) => {
    setActiveTab(item);
    let bloodGroup = item +" "+ bloodType;
    dispatch(setAnswer({ question_id: question.id, answers_id: bloodGroup, type: "input" }));
  }

 
  return (
    <View className="w-full">
      <View className="flex-row justify-center">
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
      {/* Blood Type Tabs */}
      <View className={`flex-row justify-between items-center p-2 rounded-2xl  my-5 ${theme.bgClass}`}>
        {question?.options?.map(item => (
          <TouchableOpacity
            onPress={() => handleActiveTab(item.title)}
            className={`flex-row justify-center items-center  rounded-2xl `}
            key={item.id} 
            style={{ paddingHorizontal: responsiveWidth(5),paddingVertical:responsiveHeight(1), transform: [{scale: activeTab === item.title ? 1.1 : 1}], backgroundColor: activeTab === item.title ? Colors.Malachite : 'transparent'}}
            >
            <CustomText
              variant="normal"
              fontWeight="semibold"
              lineHeight={responsiveFontSize(4)}
              style={{fontSize: responsiveFontSize(3),color:theme.headingText}}>
              {item.title}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>
      {/* Blood Selected*/}
      {
          activeTab !== '' ? <>
            <View style={{height: responsiveHeight(60), justifyContent:'center',alignItems:'center',marginTop:responsiveHeight(-7)}}>
        <View className="flex-row justify-center mr-3  ">
          <CustomText
            variant="normal"
            fontWeight="semibold"
            style={{fontSize: responsiveFontSize(25),color:theme.headingText}}>
            {activeTab}
          </CustomText>
          <CustomText
            variant="normal"
            fontWeight="semibold"
            style={{fontSize: responsiveFontSize(8), position:'absolute',top:responsiveHeight(10),right:activeTab =="A"? -10 : -40}}>
            {bloodType && bloodType === "positive" ? <FontIcon name='plus' size={responsiveFontSize(6)} color={Colors.RedNeonFuchsia} />:<FontIcon size={responsiveFontSize(6)} name="minus" color={Colors.RedNeonFuchsia} />}
          
          </CustomText>
         
        </View>
        <View className="flex-row justify-center gap-4 absolute " style={{bottom:40}}>
          <Pressable style={{backgroundColor:Colors.BlueCrayola}} className=" py-2 px-3 rounded-2xl"  onPress={()=>handleAnswer("positive")}>
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{fontSize: responsiveFontSize(1.8)}}>
              <PlusIcon size={responsiveFontSize(6)} color={Colors.White} />
            </CustomText>
          </Pressable>
          <View className="justify-center items-center py-2 px-3 rounded-2xl">
            <CustomText
              variant="normal"
              fontWeight="semibold"
              className="text-slate-400"
              style={{fontSize: responsiveFontSize(2),color:theme.subText}}>
              Or
            </CustomText>
          </View>
          <Pressable className="bg-red-500 py-2 px-3 rounded-2xl" onPress={()=>handleAnswer("negative")}>
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{fontSize: responsiveFontSize(1.8)}}>
              <MinusIcon size={responsiveFontSize(6)} color={Colors.White} />
            </CustomText>
          </Pressable>
        </View>
      </View>
          </>: <View style={{height: responsiveHeight(34), justifyContent:'center',alignItems:'center',}}>
         
          <View className='flex justify-center items-center '>
        <FastImage resizeMode={FastImage.resizeMode.contain} source={ICON.bloodType}  style={{width:responsiveWidth(50),height:responsiveHeight(20)}} />
      </View>
          <CustomText
            variant="normal"
            fontWeight="semibold"
            style={{fontSize: responsiveFontSize(2),color:theme.headingText}}>
            Please Select any one Blood Type
          </CustomText>
          </View>
         }
    
    </View>
  );
};

export default Question5;

const styles = StyleSheet.create({});
