import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { QuestionAnswerProps } from './types/QuestionTypes'
import { CustomText } from 'components/Text/CustomText'
import { useState, useRef } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { Colors } from 'configs'
import { Picker, DatePicker } from 'react-native-wheel-pick';
import moment from 'moment'
import { setAnswer } from 'redux/reducers/healthAssessmentSlice'
import { useDispatch } from 'react-redux'
import AgeSlider from 'components/AgeSlider/AgeSlider'
import { useTheme } from 'configs/theme/ThemeProvider'

type Props = {}
const ageFormat = [
  {
    id: 1,
    title: 'Age',
  
  },
  {
    id: 2,
    title: 'Date',
   
  },

];
const Question3 = ({ question ,answer}: QuestionAnswerProps)=> {
  let reverseDate = moment(answer?.response, 'YYYY-MM-DD').toISOString(); // Convert to ISO format
  const [selectedAge, setSelectedAge] = useState( reverseDate ||'')
  const dispatch = useDispatch();
  let selectedTab =(answer?.response === undefined || answer?.response === '') ? 'Age' :(typeof answer?.response === 'number' ? 'Age' : 'Date');
  const [activeTab, setActiveTab] = useState(selectedTab);
  const {theme,isDarkMode} = useTheme(); 

  const handleActiveTab = (item: string) => {
    setActiveTab(item);
   
  }
 
  return (
    <View className="px-4 h-full">
      <View className='flex-row justify-center mb-3'>
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
   
      <View className={`flex-row  justify-center  items-center   rounded-2xl mb-5 ${theme.bgClass}`}>
        {ageFormat?.map(item => (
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
      
      {/* Age selector container */}
      <View className='flex-1 mb-4' >
        {/* Move highlightBox after ScrollView to allow touch events */}
       
        {
  activeTab === 'Age' ? (
    <View style={{ width: responsiveWidth(90), height: responsiveHeight(50) }}>
      <AgeSlider answer={answer} question={question} />
    </View>
  ) : (
    <DatePicker
      style={{
        backgroundColor: 'transparent',
        width: responsiveWidth(90),
        height: responsiveHeight(60),
      }}
      onDateChange={(date:any) => {
        const formattedDate = moment(date).format('YYYY-MM-DD');
        setSelectedAge(formattedDate); // Update the local state
        dispatch(setAnswer({ question_id: question.id, answers_id: formattedDate, type: "input" }));
      }}
      textSize={responsiveFontSize(2.5)}
      textColor={theme.headingText}
      minimumDate={new Date('1950-01-01')}
      maximumDate={new Date(moment().format('YYYY-MM-DD'))}
      selectTextColor={Colors.Malachite}
      selectLineColor={Colors.Malachite}
      selectLineSize={2}
      // date={answer?.answers_id ? new Date(answer.answers_id) : new Date()} // Use existing date or default to today
    />
  )
}
      
      </View>
          
          {/* Show the selected age */}
        
 
    </View>
  )
}

export default Question3

const styles = StyleSheet.create({
  scrollContent: {
  
  },
  ageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  ageText: {
    fontSize: 24,
    fontFamily: 'System',
    textAlign: 'center',
    width: '100%',
  },
  selectedAge: {
    color: Colors.secondary,
    fontSize: responsiveFontSize(9),
    fontWeight: '700',
  },
  adjacentAge: {
    color: '#333333',
    fontSize: responsiveFontSize(5),
    opacity: 0.8,
  },
  farAge: {
    color: '#666666',
    fontSize: responsiveFontSize(5),
    opacity: 0.6,
  },
  veryFarAge: {
    color: '#999999',
    fontSize: responsiveFontSize(4),
    opacity: 0.3,
  },
  highlightBox: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: responsiveWidth(50),
    height: responsiveHeight(16),
    backgroundColor: '#E8FFDB',
    transform: [
      {translateY: -responsiveHeight(7)},
      {translateX: -responsiveWidth(25)},
      
    ],
    borderRadius: responsiveWidth(8),
    elevation: 10,
    borderWidth:5,
    borderColor:Colors.secondary,
    zIndex: -1,
  },
})