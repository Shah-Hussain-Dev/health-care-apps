import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React, { memo, useState, useCallback } from 'react'
import { QuestionAnswerProps } from './types/QuestionTypes'
import { CustomText } from 'components/Text/CustomText'
import { RadialSlider } from 'react-native-radial-slider';
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
import { Colors } from 'configs';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';
import { useTheme } from 'configs/theme/ThemeProvider';


const Question4 =  ({ question }: QuestionAnswerProps)=> {

  const [weight, setWeight] = useState(0);
  const dispatch = useDispatch();
  const {theme} = useTheme();

  const handleAnswer = useCallback((item: number) => {
    setWeight(item);
    dispatch(setAnswer({ question_id: question.id, answers_id: item+"Kg", type: "input" }));
  }, [dispatch, question.id, question.type]);
 
  return (
    <View>
      <View className='flex-row justify-center'>
      <CustomText variant="heading" fontWeight="semibold" style={{
        textAlign:'center',
        fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
      <View style={{height:responsiveHeight(60),alignItems:'center',justifyContent:'center'}}  >
      <RadialSlider
        // variant={'radial-circle-slider'}
        valueStyle={{fontSize:responsiveFontSize(6),color:Colors.primary}}
        value={weight}
        unitStyle={{fontSize:responsiveFontSize(5),color:Colors.Malachite}}
        thumbColor={Colors.primary}
        linearGradient={[ { offset: '0%', color:Colors.Malachite }, { offset: '60%', color: Colors.primary },{ offset: '100%', color: Colors.primary }]}
        leftIconStyle={{borderColor:Colors.primary,borderRadius:10,justifyContent:'center',height:responsiveHeight(6),width:responsiveHeight(8), paddingBottom:10,paddingLeft:4,alignItems:'center',borderWidth:1}}
        rightIconStyle={{borderColor:Colors.primary,borderWidth:1,borderRadius:10,height:responsiveHeight(6),width:responsiveHeight(8),justifyContent:'center',alignItems:'center',marginLeft:10,paddingBottom:10,paddingLeft:4}}
        contentStyle={{justifyContent:'center',alignItems:'center',borderRadius:10}}
        min={0}
        radius={responsiveHeight(17)}
        unit="Kg"
        isHideTailText
        isHideSubtitle={true}
        isHideTitle={true}
        max={200}
        buttonContainerStyle={{gap:10}}
        onChange={handleAnswer}
      />
    </View>
    </View>
  )
}

export default memo(Question4)

const styles = StyleSheet.create({
  scrollView: {
    marginVertical: 20,
  },
  ruler: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 50,
  },
  mark: {
    width: 10,
    height: 20,
    backgroundColor: 'black',
    marginHorizontal: 5,
  },
  selectedWeight: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
})