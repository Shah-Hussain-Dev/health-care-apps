// QuestionAnswer.tsx
import React from 'react';
import { View, Text, TextInput, Button, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';
import Question1 from './Question1';
import { QuestionAnswerProps } from './types/QuestionTypes';
import Question3 from './Question3';
import Question2 from './Question2';
import Question4 from './Question4';
import Question5 from './Question5';
import Question6 from './Question6';
import Question7 from './Question7';
import Question8 from './Question8';
import Question9 from './Question9';
import Question10 from './Question10';
import Question11 from './Question11';
import Question12 from './Question12';






const QuestionAnswerContainer: React.FC<QuestionAnswerProps> = ({ question }) => {
  const dispatch = useDispatch();
  const [response, setResponse] = React.useState<any>();

// question list array 


  const handleInputChange = (value: any) => {
    setResponse(value);
    dispatch(setAnswer({ questionId: question.id, response: value, question: question.type }));
  };

  return (
    <View>
     
    </View>
  );
};

export default QuestionAnswerContainer;
