import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, ImageSourcePropType, Pressable } from 'react-native';
import { QuestionAnswerProps } from './types/QuestionTypes';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { ICON } from 'images/Icon';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';
import { useTheme } from 'configs/theme/ThemeProvider';
import FastImage from 'react-native-fast-image';

type CommonQuestionType = {
  id: number;
  name: string;
  img: ImageSourcePropType;
};

const moods: CommonQuestionType[] = [
  { id: 2, name: 'sad', img: ICON.sad_emoji },
  { id: 3, name: "neutral", img: ICON.neutral_emoji },
  { id: 1, name: 'happy', img: ICON.happy_emoji },
  { id: 4, name: 'angry', img: ICON.angry_emoji },
  { id: 5, name: 'calm', img: ICON.relax_emoji },
];

// Add type for mood names
type MoodType = 'happy' | 'angry' | 'calm' | 'sad' | 'neutral';

const moodImages: Record<MoodType, ImageSourcePropType> = {
  happy: ICON.happy_emoji,
  angry: ICON.angry_emoji,
  calm: ICON.relax_emoji,
  sad: ICON.sad_emoji,
  neutral: ICON.neutral_emoji
};

const Question10 = ({ question }: QuestionAnswerProps) => {
  const [selectedMoods, setSelectedMoods] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);
  const dispatch = useDispatch();
  const {theme} = useTheme();
  const toggleMood = (mood: string) => {
    setSelectedMoods(mood);
    dispatch(setAnswer({ question_id: question.id, answers_id: mood, type: "input" }));
  };
  
  // const moods = question?.options?.map(option => ({
  //   id: option?.id,
  //   name: option?.name,
  //   img: moodImages?.[option?.name?.toLowerCase()], // Map name to image
  // })) || [];

  useEffect(() => {
    const happyIndex = moods.findIndex(mood => mood.title === 'Happy');
    if (scrollViewRef.current && happyIndex !== -1) {
      scrollViewRef.current.scrollTo({ x: happyIndex * responsiveWidth(40) + 5 * happyIndex, animated: true });
    }
  }, []);

  return (
    <View>
      <View className='items-center justify-center mt-3'>
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText,textAlign:'center'}}>
          {question.text}
        </CustomText>
      <CustomText variant="heading" style={{fontSize:responsiveFontSize(1.8),color:theme.subText,textAlign:'center'}}>{question.subText}</CustomText>
      </View>
      <ScrollView 
        ref={scrollViewRef}
        // horizontal 
        showsHorizontalScrollIndicator={false} 
        style={{ marginTop: 20 }}
      >
      <View className='flex-row justify-between items-center gap-y-3 mt-2 flex-wrap '>
      {question?.options.map(mood => (
          <Pressable className={`rounded-xl  py-4 justify-center items-center ${ selectedMoods === mood.title ? 'bg-green-100' : theme.bgClass}`}  key={mood.id} onPress={() => toggleMood(mood.title)} style={{ margin: 5,width:"45%", padding: 10, borderRadius:10, borderWidth: selectedMoods === mood.title ? 2 : 0, borderColor: selectedMoods === mood.title ? Colors.Malachite : 'transparent'}}> 
            <View className=' items-center justify-center gap-3' >
            <FastImage 
              source={moodImages[mood?.title?.toLowerCase() as MoodType]} 
              style={{ width:responsiveWidth(20), height:responsiveWidth(20)}}
              resizeMode={FastImage.resizeMode.contain} 
            />
           <CustomText onPress={() => toggleMood(mood.title)} variant="normal" style={{textAlign:'center',fontSize:responsiveFontSize(2),color:selectedMoods === mood.title ? Colors.Malachite : theme.headingText}}>
              {mood.title}
            </CustomText>
            </View>
           </Pressable>
        ))}
      </View>
      </ScrollView>
    </View>
  )
}

export default Question10

