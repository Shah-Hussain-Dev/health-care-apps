import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {QuestionAnswerProps} from './types/QuestionTypes';
import {CustomText} from 'components/Text/CustomText';
import {ICON} from 'images/Icon';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import GenderIcon from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';
import { useTheme } from 'configs/theme/ThemeProvider';

const Question2 = ({question,answer}: QuestionAnswerProps) => {
  const dispatch = useDispatch();
  const [gender, setGender] = useState(answer?.response || '');
  const {theme,isDarkMode} = useTheme();

  const handleAnswer = (item: string) => {
    setGender(item);
    dispatch(setAnswer({ question_id: question.id, answers_id: item, type: "input" }));
  };

  return (
    <View className="flex-1 mt-3 ">
      <View >
      <View className="flex-row justify-center mb-8">
      <CustomText variant="heading" fontWeight="semibold" style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
      <View className="justify-center items-center mb-10 gap-y-8 ">
        
        <Pressable 
        onPress={() => handleAnswer('male')}
          className=" items-center justify-center"
          style={[styles.cardContainer, {transform:[{scale:gender === 'male' ? 1.1 :1}] },]}>
          <Image
            source={ICON.male}
            resizeMode="contain"
            style={{height: '100%', width: '100%'}}
          />
          <View
            
            style={[
              styles.labelContainer,
              {backgroundColor: gender === 'male' ? Colors.Malachite :Colors.White},
             
            ]}>
            <GenderIcon
              name="male-outline"
              size={20}
              color={gender === 'male' ? Colors.White : Colors.Gray}
            />
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                color: gender === 'male' ? Colors.White : Colors.Gray,
                marginTop: 4,
              }}>
              Male
            </CustomText>
          </View>
        </Pressable>
        <Pressable
         onPress={() => handleAnswer('female')}
          className=" items-center justify-center "
          style={[styles.cardContainer, {transform:[{scale:gender === 'female' ? 1.1 :1}] }]}>
          <Image
            source={ICON.female}
            resizeMode="contain"
            style={{height: '100%', width: '100%'}}
          />
          <View  style={[
              styles.labelContainer,
              {backgroundColor: gender === 'female' ? Colors.Malachite :Colors.White},
            ]}>
            <GenderIcon
              name="female-outline"
              size={20}
              color={gender === 'female' ? Colors.White : Colors.Gray}
            />
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                color: gender === 'female' ? Colors.White : Colors.Gray,
                marginTop: 4,
              }}>
              Female
            </CustomText>
          </View>
        </Pressable>
      </View>

      </View>
    </View>
  );
};

export default Question2;

const styles = StyleSheet.create({
  cardContainer: {
    height: responsiveHeight(30),
    width: '85%',
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 30,
    // elevation:10,
    // backgroundColor:Colors.White
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    justifyContent: 'center',
    borderTopWidth: 0.5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderColor: Colors.borderColor,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    height: responsiveHeight(6),
    elevation: 5,
  },
});
