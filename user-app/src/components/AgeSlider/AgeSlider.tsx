import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'

import { CustomText } from 'components/Text/CustomText'
import { useState, useRef } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { Colors } from 'configs'
import { QuestionAnswerProps } from 'container/HealthAssessment/Questions/types/QuestionTypes'
import { setAnswer } from 'redux/reducers/healthAssessmentSlice'
import { useDispatch } from 'react-redux'
import moment from 'moment'
import { useTheme } from 'configs/theme/ThemeProvider'

type Props = {}

const AgeSlider = ({ question ,answer}: QuestionAnswerProps)=> {
  let preserveAge = typeof answer?.answers_id === 'number' ? answer.answers_id : 18
  const [selectedAge, setSelectedAge] = useState(preserveAge)
  const scrollViewRef = useRef<ScrollView>(null)
  const itemHeight = responsiveHeight(11) // Reduced height to fit more items
  const dispatch = useDispatch();
  const {theme} = useTheme();
  // Add useEffect to set initial scroll position
  React.useEffect(() => {
    // Wait for layout to complete
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({
        y: (selectedAge - 1) * itemHeight,
        animated: false
      });
    }, 100);
  }, []);

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y
    const centerIndex = Math.round(offsetY / itemHeight) + 1  // Added +1 and changed Math.floor to Math.round
    setSelectedAge(centerIndex)
    dispatch(setAnswer({ question_id: question.id, answers_id: selectedAge+'y', type: "input" }));
  }
 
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
      color: Colors.Malachite,
      fontSize: responsiveFontSize(8),
      fontWeight: '700',
    },
    adjacentAge: {
      color: theme.headingText,
      fontSize: responsiveFontSize(5),
      opacity: 0.8,
    },
    farAge: {
      color: theme.subText,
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
      width: responsiveWidth(40),
      height: responsiveHeight(12),
      backgroundColor: '#E8FFDB',
      transform: [
        {translateY: -responsiveHeight(3)},
        {translateX: -responsiveWidth(19.5)},
        
      ],
      borderRadius: responsiveWidth(8),
      elevation: 10,
      borderWidth:5,
      borderColor:Colors.secondary,
      zIndex: -1,
    },
  })

  return (
    <View className="flex-1 px-4 h-full ">
      {/* Age selector container */}
      <View >
        {/* Move highlightBox after ScrollView to allow touch events */}
        <ScrollView 
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{  paddingVertical: itemHeight * 2, alignItems: 'center' }}
          onScroll={handleScroll}
          snapToInterval={itemHeight}
          decelerationRate="fast"
          scrollEventThrottle={16}
        >
           {Array.from({ length: 100 }, (_, i) => i + 1).map((age) => (
            <View 
              key={age} 
              style={[
                styles.ageContainer, 
                { height: itemHeight, width: '100%' },
                age === selectedAge && {  backgroundColor: '#E8FFDB',borderWidth:4,borderColor:Colors.Malachite,borderRadius:responsiveWidth(5), height: itemHeight * 1.5, width: '90%' }
              ]}
            >
              <Text
                style={[
                  styles.ageText,
                  age === selectedAge && styles.selectedAge,
                  Math.abs(age - selectedAge) === 1 && styles.adjacentAge,
                  Math.abs(age - selectedAge) === 2 && styles.farAge,
                  Math.abs(age - selectedAge) > 1 && styles.veryFarAge,
                ]}
              >
                {age}
              </Text>
            </View>
          ))}

        </ScrollView>
        
        {/* Moved highlightBox here */}
        {/* <View pointerEvents="none" style={styles.highlightBox} /> */}
      </View>

 
          
 
    </View>
  )
}

export default AgeSlider

