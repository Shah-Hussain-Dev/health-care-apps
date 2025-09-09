import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {QuestionAnswerProps} from './types/QuestionTypes';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useDispatch} from 'react-redux';
import {setAnswer} from 'redux/reducers/healthAssessmentSlice';
import {ICON} from 'images/Icon';
import {QuestionTypes} from 'container/HealthAssessment/Questions/types/QuestionTypes';
import {useTheme} from 'configs/theme/ThemeProvider';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
// const goalList = [
//   {
//     id: 1,
//     title: 'Weight Management',
//     description: 'Achieve and maintain a healthy weight',
//   },
//   {
//     id: 2,
//     title: 'Physical Activity',
//     description: 'Exercise regularly and stay active',
//   },
//   {
//     id: 3,
//     title: 'Better Nutrition',
//     description: 'Develop healthy eating habits',
//   },
//   {
//     id: 4,
//     title: 'Mental Wellness',
//     description: 'Improve mental health and reduce stress',
//   },
//   {
//     id: 5,
//     title: 'Sleep Quality',
//     description: 'Get better quality and quantity of sleep',
//   },

// ];

// Define an interface for the goal items
interface GoalItem {
  id: number;
  title: string;
  description?: string;
}

const Question1 = ({question, answer}: QuestionAnswerProps) => {
  // Initialize goals with either the answer response or an empty array
  const initialGoals = Array.isArray(answer?.answers_id)
    ? answer.answers_id
    : [];
  const [goals, setGoals] = useState<GoalItem[]>(initialGoals); // Initialize with the answer prop if it's an array
  const dispatch = useDispatch();
  const {theme} = useTheme();
  const handleGoal = (data: GoalItem) => {
    setGoals(prevSelected => {
      const updatedGoals = prevSelected.some(item => item.id === data.id)
        ? prevSelected.filter(item => item.id !== data.id)
        : [...prevSelected, data];

      // Format updatedGoals to the desired structure
      const formattedGoals = updatedGoals.map(goal => ({
        id: goal.id,
        answer: goal.title, // Assuming title is the answer
      }));

      // Dispatch with the updated goals
      dispatch(
        setAnswer({
          question_id: question.id,
          answers_id: formattedGoals,
          type: 'multi',
        }),
      );
      return updatedGoals; // Return the updated state
    });
  };

  return (
    <View className=" justify-center items-center h-full">
      <View className=" items-center justify-center  ">
        <CustomText
          variant="heading"
          fontWeight="semibold"
          style={{fontSize: responsiveFontSize(2.5), color: theme.headingText}}>
          {question.text}
        </CustomText>
      </View>
      <View className="flex justify-center items-center ">
        <Image
          source={ICON.goal}
          resizeMode="contain"
          style={{
            width: responsiveWidth(60),
            height: responsiveHeight(30),
            resizeMode: 'contain',
          }}
        />
      </View>
      <View className="">
        {question?.options?.map(item => (
          <Pressable
            onPress={() => handleGoal(item)}
            key={item?.id}
            style={{
              paddingVertical: responsiveWidth(5),
              borderRadius: responsiveWidth(4),
              borderWidth: goals.some(goal => goal.id === item.id) ? 2 : 0,
              borderColor: goals.some(goal => goal.id === item.id)
                ? Colors.Malachite
                : 'transparent',
              backgroundColor: goals.some(goal => goal.id === item.id)
                ? Colors.MalachiteOpacity
                : theme.glassBackground,
            }}
            className={`px-2 w-full flex-row items-center justify-center mt-3 ${
              !goals.some(goal => goal.id === item.id)
                ? theme.bgClass
                : 'bg-emerald-100'
            }`}>
            <View className="flex-row items-center justify-between w-full px-3">
              <View className="flex-row items-center gap-2">
                <CustomText
                  variant="normal"
                  fontWeight="semibold"
                  style={{
                    fontSize: responsiveFontSize(2),
                    color: !goals.some(goal => goal.id === item.id)
                      ? theme.headingText
                      : Colors.Malachite,
                  }}>
                  {item.title}
                </CustomText>
              </View>
              {goals.some(goal => goal.id === item.id) && (
                <Icon
                  name="radio-button-checked"
                  size={30}
                  color={Colors.Malachite}
                />
              )}
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default Question1;
