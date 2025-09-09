import { CustomText } from 'components/Text/CustomText'
import { Colors } from 'configs'
import { useTheme } from 'configs/theme/ThemeProvider'
import { ICON } from 'images/Icon'
import React, { useState } from 'react'
import { Image, Pressable, View } from 'react-native'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { useDispatch } from 'react-redux'
import { setAnswer } from 'redux/reducers/healthAssessmentSlice'
import { QuestionAnswerProps } from './types/QuestionTypes'
import FastImage from 'react-native-fast-image'
export type ValueType= {
  id: number | null;
  title:string;
  description: string;
}
const exerciseQuestion = [
  {
    id: 1,
    title:"Sedentary",
    description:"I do almost no exercise"
  },
  {
    id: 2,
    title:"Slightly Active",
    description:"I exercise up to 2 days per week"
  },
  {
    id: 3,
    title:"Moderately Active",
    description:"I exercise 3-5 days per week"
  },
  {
    id: 4,
    title:"Very Active",
    description:"I exercise 6-7 days per week"
  },
  {
    id: 5,
    title:"Extremely Active",
    description:"I exercise every day"
  }
]


const Question6 =  ({ question }: QuestionAnswerProps) => {
  const [value,setValue] = useState<ValueType>({
    id: null,
    title: '',
    description: '',
  })
  const dispatch = useDispatch();
const {theme} = useTheme();
  const handleAnswer = (item: ValueType) => {
    setValue(item);
    const payload = {
      id: item?.id,
      answer: item.title // Assuming title is the answer
    }
    
    // Dispatch with the updated goals
    dispatch(setAnswer({ question_id: question.id, answers_id: [payload], type: "single" }));  };
  return (
    <View className='w-full'>
      <View className='items-center justify-center mt-3'>
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      <CustomText variant="heading"  style={{fontSize:responsiveFontSize(2),color:theme.subText}}>{question.subText}</CustomText>
     </View>
      <View className='flex justify-center items-center mb-6'>
        <FastImage source={ICON.fitness} resizeMode='contain' style={{width:responsiveWidth(60),height:responsiveHeight(40)}} resizeMode={FastImage.resizeMode.contain} />
      </View>


   <View className=' '>
    {
      question?.options?.map(item=>(
        <Pressable onPress={()=>handleAnswer(item)} key={item.id} className='mb-4'>
        <View style={value?.title === item?.title ? {borderWidth: 2,borderColor: Colors.Malachite,backgroundColor:Colors.MalachiteOpacity } : {borderWidth: 0,borderColor: Colors.Malachite,backgroundColor:theme.glassBackground} } className={`flex-row justify-between items-center  px-2 py-4 rounded-xl `}>
        <View className=' px-1'>
        <CustomText variant="normal" fontWeight='semibold' style={{color: value?.title === item.title ? Colors.Malachite : theme.headingText}}>{item.title}</CustomText>
          <CustomText variant="small"  style={{color: value?.title === item?.title ? Colors.Malachite : theme.subText}}>{item.description}</CustomText>
        </View>
        {
              value?.title === item.title && <Icon
                name="radio-button-checked"
                size={30}
                color={Colors.Malachite}
              /> 
             }
        </View>
        </Pressable>
      ))
    }
   </View>
    </View>
  )
}

export default Question6

