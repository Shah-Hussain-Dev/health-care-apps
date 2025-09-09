import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { QuestionAnswerProps } from './types/QuestionTypes';
import { CustomText } from 'components/Text/CustomText';



const Question11 = ({ question }: QuestionAnswerProps) => {

  return (
    <View>
      <View className='flex-row justify-center'>
      <CustomText variant="heading" fontWeight="semibold">{question.text}</CustomText>
     </View>
    </View>
  )
}

export default Question11

const styles = StyleSheet.create({})