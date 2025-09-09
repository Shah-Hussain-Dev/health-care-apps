// QuestionAnswer.tsx
import React from 'react';
import { View, Text, TextInput, Button, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { setAnswer } from 'redux/reducers/healthAssessmentSlice';


interface Question {
  id: number;
  text: string;
  type: 'text' | 'number' | 'multiple-choice';
  options?: string[];
}

interface QuestionAnswerProps {
  question: Question;
}

const QuestionAnswer: React.FC<QuestionAnswerProps> = ({ question }) => {
  const dispatch = useDispatch();
  const [response, setResponse] = React.useState<any>();

  const handleInputChange = (value: any) => {
    setResponse(value);
    dispatch(setAnswer({ questionId: question.id, response: value,question: question.type }));
  };

  return (
    <View>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>{question.text}</Text>

      {question.type === 'text' && (
        <TextInput
          style={{ borderWidth: 1, padding: 10 }}
          placeholder="Type your answer"
          onChangeText={handleInputChange}
          value={response}
        />
      )}

      {question.type === 'number' && (
        <TextInput
          style={{ borderWidth: 1, padding: 10 }}
          placeholder="Enter a number"
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange(Number(text))}
          value={response ? String(response) : ''}
        />
      )}

      {question.type === 'multiple-choice' && question.options && (
        <View>
          {question.options.map((option) => (
            <TouchableOpacity key={option} onPress={() => handleInputChange(option)}>
              <Text style={{ padding: 10 }}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

export default QuestionAnswer;
