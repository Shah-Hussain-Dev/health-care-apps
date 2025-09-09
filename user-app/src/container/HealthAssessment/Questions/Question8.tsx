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
import { Picker } from 'react-native-wheel-pick';

const heightTabs = [
  {
    id: 1,
    title: 'Feet',
  },
  {
    id: 2,
    title: 'CM',
  },
  
];

const Question8 = ({question}: QuestionAnswerProps) => {
  const [activeTab, setActiveTab] = useState('Feet');
  const [feet,setFeet]= useState(0)
  const [cm,setCm]= useState(100)
  const [inches,setInches]= useState(0)
  const dispatch = useDispatch();
  const {theme} = useTheme();
  function convertToCentimeters(feet:number, inches:number):number {
    const feetToCm = feet * 30.48; // 1 foot = 30.48 cm
    const inchesToCm = inches * 2.54; // 1 inch = 2.54 cm
    return Math.round(feetToCm + inchesToCm);
}

  const heightInCm = Array.from({ length: 300 }, (_, i) => ({
    value: i,
    label: `${i} cm`,
  }));
  const heightInInches = Array.from({ length: 12 }, (_, i) => ({
    value: i,
    label: `${i} inches`,
  }));
  const heightInFeet = Array.from({ length: 11 }, (_, i) => ({
    value: i,
    label: `${i} feet`,
  }));

  const handleActiveTab = (item: string) => {
    setActiveTab(item);

    // dispatch(setAnswer({ questionId: question.id, response: bloodGroup, question: question.type }));
  }

  const handleScrollCM = (value:number)=>{
    if(value){
      setCm(value)
      dispatch(setAnswer({ question_id: question.id, answers_id: cm, type: "input" }));
    }
  }
  const handleInches = (value:number) => { 
    if(value){
      setInches(value);
      let finalData =convertToCentimeters(feet,value);
      dispatch(setAnswer({ question_id: question.id, answers_id: finalData, type:'input' }));
    }
  }
  const handleFeet = (value:number) => { 
    if(value){
      setFeet(value);
      let finalData =convertToCentimeters(value,inches);
      dispatch(setAnswer({ question_id: question.id, answers_id: finalData, type:'input' }));
    }
  }
  
 
  return (
    <View className="w-full">
      <View className="flex-row justify-center">
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
      {/* Height Type Tabs */}
      {/* <View className={`flex-row items-center justify-center self-center rounded-2xl w-full p-2   my-5 ${theme.bgClass}`} style={{width:responsiveWidth(55)}}>
        {heightTabs?.map(item => (
          <TouchableOpacity
            onPress={() => handleActiveTab(item.title)}
            className={`flex-row  justify-center items-center px-8 py-2 rounded-2xl `}
            key={item.id} 
            style={{ transform: [{scale: activeTab === item.title ? 1.1 : 1}], backgroundColor: activeTab === item.title ? Colors.Malachite : 'transparent'}}
            >
            <CustomText
              variant="normal"
              fontWeight="semibold"
              lineHeight={responsiveFontSize(4)}
              style={{fontSize: responsiveFontSize(2.5),color:theme.headingText}}>
              {item.title}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View> */}
          <View className={`flex-row  justify-center  items-center   rounded-2xl my-5 ${theme.bgClass}`}>
        {heightTabs?.map(item => (
          <TouchableOpacity
            onPress={() => handleActiveTab(item.title)}
            className={`flex-row flex-1  self-center justify-center items-center  px-8 py-4 rounded-2xl`}
            key={item.id}
            style={{backgroundColor:  activeTab === item.title ? Colors.Malachite : 'transparent'}}
            >
            <CustomText
              variant="normal"
              fontWeight="semibold"
              lineHeight={responsiveFontSize(2.8)}
              style={{fontSize: responsiveFontSize(2),color: theme.text}}>
              {item.title}
            </CustomText>
          </TouchableOpacity>
        ))}
      </View>
      <View className=' items-center mt-4  '>
      {
        activeTab ==="CM"? (
          <Picker
        style={{ backgroundColor: 'transparent',borderRadius:10, width: "100%", height: responsiveHeight(55) }}
        selectedValue={cm}
        pickerData={heightInCm}
        onValueChange={handleScrollCM}
        textSize={responsiveFontSize(3)}
        textColor={theme.headingText}
        selectTextColor={Colors.Malachite}
        selectLineColor={Colors.Malachite}
        selectLineSize={2}
      />
        ):(
         <> 
          <View className='flex-row justify-center gap-4 flex-1'>
          <Picker
         style={{ backgroundColor: 'transparent',borderRadius:10, width: "30%", height: responsiveHeight(55) }}
         selectedValue={feet}
         pickerData={heightInFeet}
         onValueChange={handleFeet}
         textSize={responsiveFontSize(3)}
         textColor={theme.headingText}
         selectTextColor={Colors.Malachite}
         selectLineColor={Colors.Malachite}
         selectLineSize={2}
       />
          <Picker
         style={{ backgroundColor: 'transparent',borderRadius:10, width: "30%", height: responsiveHeight(55) }}
         selectedValue={inches}
         pickerData={heightInInches}
         onValueChange={handleInches}
        textSize={responsiveFontSize(3)}
        textColor={theme.headingText}
        selectTextColor={Colors.Malachite}
        selectLineColor={Colors.Malachite}
        selectLineSize={2}
       />
          </View>
       </>

        )
      }
      </View>
    </View>
  );
};

export default Question8;


