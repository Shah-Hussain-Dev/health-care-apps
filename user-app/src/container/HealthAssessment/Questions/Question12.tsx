import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { QuestionAnswerProps } from './types/QuestionTypes';
import { CustomText } from 'components/Text/CustomText';



const Question12 = ({ question }: QuestionAnswerProps) => {

  return (
    <View>
     <View className='flex-row justify-center'>
      <CustomText variant="heading" fontWeight="semibold">{question.text}</CustomText>
     </View>
    </View>
  )
}

export default Question12

const styles = StyleSheet.create({})