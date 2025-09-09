// HealthAssessmentScreen.tsx
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import axios from 'axios';
import Loader from 'components/Loader/Loader';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import {
  HEALTH_ASSESSMENT_QUESTIONS_LIST,
  HEALTH_ASSESSMENT_SUBMIT,
} from 'configs/Const';
import {useTheme} from 'configs/theme/ThemeProvider';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {StackNavigation} from 'navigation';
import React, {memo, useEffect, useState} from 'react';
import {
  BackHandler,
  ImageBackground,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import {ArrowRightIcon} from 'react-native-heroicons/solid';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import {useDispatch, useSelector} from 'react-redux';
import {
  nextQuestion,
  resetQuestions,
  skipQuestion,
} from 'redux/reducers/healthAssessmentSlice';
import {RootState} from 'redux/store/store';
import {getUserToken} from 'utils/localStorage/asynStorage';
import scale from 'utils/scale';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import Question1 from './Questions/Question1';
import Question10 from './Questions/Question10';
import Question2 from './Questions/Question2';
import Question3 from './Questions/Question3';
import Question4 from './Questions/Question4';
import Question5 from './Questions/Question5';
import Question6 from './Questions/Question6';
import Question7 from './Questions/Question7';
import Question8 from './Questions/Question8';
import Question9 from './Questions/Question9';
import {QuestionTypes} from './Questions/types/QuestionTypes';

// const questions = [
//   {
//     id: 1,
//     text: 'Select Your Goal?',
//     type: 'goal',
//     options: [
//       {
//         id: 1,
//         title: 'Weight Management',
//         description: 'Achieve and maintain a healthy weight',
//       },
//       {
//         id: 2,
//         title: 'Physical Activity',
//         description: 'Exercise regularly and stay active',
//       },
//       {
//         id: 3,
//         title: 'Better Nutrition',
//         description: 'Develop healthy eating habits',
//       },
//       {
//         id: 4,
//         title: 'Mental Wellness',
//         description: 'Improve mental health and reduce stress',
//       },
//       {
//         id: 5,
//         title: 'Sleep Quality',
//         description: 'Get better quality and quantity of sleep',
//       },
//     ],
//   },
//   {id: 2, text: 'Select Your Gender', type: 'gender', options: []},
//   {id: 3, text: 'What is your Age?', type: 'age', options: []},
//   {
//     id: 4,
//     text: 'What is your current weight right now?',
//     type: 'weight',
//     options: [],
//   },
//   {
//     id: 5,
//     text: 'What is your official blood type?',
//     type: 'blood-type',
//     options: [
//       {
//         id: 1,
//         title: 'A',
//       },
//       {
//         id: 2,
//         title: 'B',
//       },
//       {
//         id: 3,
//         title: 'AB',
//       },
//       {
//         id: 4,
//         title: 'O',
//       },
//     ],
//   },
//   {
//     id: 6,
//     text: 'Your activity Level?',
//     type: 'fitness',
//     subText: 'How frequently do you exercise',
//     options: [
//       {
//         id: 1,
//         title: 'Sedentary',
//         description: 'I do almost no exercise',
//       },
//       {
//         id: 2,
//         title: 'Slightly Active',
//         description: 'I exercise up to 2 days per week',
//       },
//       {
//         id: 3,
//         title: 'Moderately Active',
//         description: 'I exercise 3-5 days per week',
//       },
//       {
//         id: 4,
//         title: 'Very Active',
//         description: 'I exercise 6-7 days per week',
//       },
//       {
//         id: 5,
//         title: 'Extremely Active',
//         description: 'I exercise every day',
//       },
//     ],
//   },
//   {
//     id: 7,
//     text: 'Medical Conditions?',
//     type: 'medical-conditions',
//     subText: 'Please enter all the previous medical conditions',
//     options: [
//       // name key is must. It is to show the text in front
//       {id: 1, title: 'Diabetes'},
//       {id: 2, title: 'Heart Conditions'},
//       {id: 3, title: 'Asthma'},
//       {id: 4, title: 'Hypertension'},
//       {id: 5, title: 'Cholesterol'},
//       {id: 6, title: 'Obesity'},
//       {id: 7, title: 'Arthritis'},
//       {id: 9, title: 'Kidney Disease'},
//       {id: 10, title: 'Stroke'},
//       {id: 11, title: 'Alzheimer’s Disease'},
//       {id: 12, title: 'Parkinson’s Disease'},
//       {id: 13, title: 'Multiple Sclerosis'},
//       {id: 14, title: 'Epilepsy'},
//       {id: 15, title: 'Chronic Obstructive Pulmonary Disease (COPD)'},
//       {id: 16, title: 'Anemia'},
//       {id: 17, title: 'Gout'},
//       {id: 18, title: 'Liver Disease'},
//       {id: 19, title: 'Thyroid Disorders'},
//       {id: 20, title: 'Sleep Apnea'},
//     ],
//   },

//   // {id: 8, text: 'Allergies', type: 'allergies',subText:"Do you have any ongoing allergies?"},
//   {
//     id: 8,
//     text: 'Specifies Allergies',
//     type: 'allergies-type',
//     subText: 'Please specify your allergy',
//     options: [
//       {id: 1, title: 'Pollen'},
//       {id: 2, title: 'Dust mites'},
//       {id: 3, title: 'Pet dander'},
//       {id: 4, title: 'Mold'},
//       {id: 5, title: 'Peanuts'},
//       {id: 6, title: 'Tree nuts (e.g., walnuts, almonds)'},
//       {id: 7, title: 'Milk'},
//       {id: 8, title: 'Eggs'},
//       {id: 9, title: 'Shellfish (e.g., shrimp, lobster)'},
//       {id: 10, title: 'Fish (e.g., salmon, tuna)'},
//       {id: 11, title: 'Wheat'},
//       {id: 12, title: 'Soy'},
//       {id: 30, title: 'Certain plants (e.g., poison ivy, poison oak)'},
//       {id: 13, title: 'Insect stings (e.g., bees, wasps)'},
//       {id: 14, title: 'Latex'},
//       {id: 26, title: 'Cockroach allergens'},
//       {id: 15, title: 'Penicillin (antibiotics)'},
//       {id: 16, title: 'Fragrances'},
//       {id: 17, title: 'Smoke (e.g., tobacco, wood)'},
//       {id: 18, title: 'Animal fur or hair'},
//       {id: 19, title: 'Grass'},
//       {id: 20, title: 'Ragweed'},
//       {id: 21, title: 'Perfumes and colognes'},

//       {id: 22, title: 'Cleaning products'},
//       {id: 23, title: 'Nickel (metal allergy)'},
//       {id: 24, title: 'Cosmetics (e.g., makeup, lotions)'},
//       {id: 25, title: 'Chlorine'},

//       {id: 27, title: 'Red dye'},
//       {id: 28, title: 'Aspartame (artificial sweetener)'},
//       {id: 29, title: 'Hair dyes'},
//     ],
//   },
//   {
//     id: 9,
//     text: "What's your mood?",
//     type: 'mood',
//     subText:
//       'Select the mood that reflects the most how you are feeling at this moment',

//     options: [
//       {id: 2, title: 'Sad'},
//       {id: 3, title: 'Neutral'},
//       {id: 1, title: 'Happy'},
//       {id: 4, title: 'Angry'},
//       {id: 5, title: 'Calm'},
//     ],
//   },
//   // {id: 13, text: "What's your sleep level", type: 'sleep-level',subText:"Please enter your sleep level"},

//   // Additional questions as needed
// ];

const HealthAssessmentScreen: React.FC = () => {
  const dispatch = useDispatch();
  const route = useRoute();
  const navigation = useNavigation<StackNavigation>();
  const {navigate} = navigation;
  const {theme, isDarkMode} = useTheme();
  const [questions, setQuestions] = useState<QuestionTypes[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [submitLoader, setSubmitLoader] = useState<boolean>(false);
  const [isDataAvailable, setIsDataAvailable] = useState<boolean>(false);
  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        const currentRoute: string[] = navigation.getState().routeNames;
        if (currentRoute.includes(currentRouteName)) {
          // Custom behavior for the Home screen
          return true;
        } else {
          // Default behavior for other screens
          return false;
        }
      };
      // Add the back button listener only when the Home screen is focused
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButton,
      );

      // Remove the back button listener when leaving the Home screen
      return () => backHandler.remove();
    }, [navigation]),
  );
  useEffect(() => {
    dispatch(resetQuestions());
    getHealthAssessmentQuestions();
  }, []);

  const getHealthAssessmentQuestions = async () => {
    try {
      setLoading(true);
      const res = await axios.get(HEALTH_ASSESSMENT_QUESTIONS_LIST);
      console.log('Health Assessment Questions', res?.data);
      if (res?.data?.data) {
        setIsDataAvailable(true);
        setQuestions(res?.data?.data);
      } else {
        setIsDataAvailable(false);
        setQuestions([]);
      }
    } catch (error) {
      console.log('Error getting health assessment questions', error);
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = useSelector(
    (state: RootState) => state.assessment.currentIndex,
  );
  const currentAnswer = useSelector(
    (state: RootState) => state.assessment.answers,
  );
  const currentRouteName: string = route.name;
  const toastConfig = getToastConfig();
  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100; // Calculate progress percentage
  const renderQuestionList = [
    {
      id: 1,
      renderQuestion: (
        <Question1 answer={currentAnswer[0]} question={questions[0]} />
      ),
    },
    {
      id: 2,
      renderQuestion: (
        <Question2 answer={currentAnswer[1]} question={questions[1]} />
      ),
    },
    {
      id: 3,
      renderQuestion: (
        <Question3 answer={currentAnswer[2]} question={questions[2]} />
      ),
    },
    {
      id: 4,
      renderQuestion: (
        <Question4 answer={currentAnswer[3]} question={questions[3]} />
      ),
    },
    {
      id: 5,
      renderQuestion: (
        <Question8 answer={currentAnswer[4]} question={questions[4]} />
      ),
    },
    {
      id: 6,
      renderQuestion: (
        <Question5 answer={currentAnswer[5]} question={questions[5]} />
      ),
    },
    {
      id: 7,
      renderQuestion: (
        <Question6 answer={currentAnswer[6]} question={questions[6]} />
      ),
    },
    {
      id: 8,
      renderQuestion: (
        <Question7 answer={currentAnswer[7]} question={questions[7]} />
      ),
    },
    {
      id: 9,
      renderQuestion: (
        <Question9 question={questions[8]} answer={currentAnswer[8]} />
      ),
    },
    {
      id: 10,
      renderQuestion: (
        <Question10 question={questions[9]} answer={currentAnswer[9]} />
      ),
    },

    // {
    //   id: 11,
    //   renderQuestion: <Question11 question={questions[10]} />,

    // },
    // {
    //   id: 12,
    //   renderQuestion: <Question12 question={questions[11]} />,

    // },
    // {
    //   id: 13,
    //   renderQuestion: <Question13 question={questions[12]} />,
    //   q_type: 'allergies-type',
    // },

    // Additional questions as needed
  ];

  const onSubmit = async () => {
    try {
      setSubmitLoader(true);
      const token = await getUserToken();
      const res = await axios.post(
        HEALTH_ASSESSMENT_SUBMIT,
        {responses: currentAnswer},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res?.data?.status) {
        showNotification('success', 'Success', res?.data?.message);
        setTimeout(() => {
          navigate('Symptoms');
        }, 2500);
      }


    } catch (error: any) {
      // console.log('Error submitting', error?.response?.data);
      if (error.response) {
        showNotification('error', 'Error', error?.response?.data?.message);
      }
    } finally {
      setSubmitLoader(false);
    }
  };

  return (
    <ImageBackground
       source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
      style={{flex: 1, paddingTop: responsiveHeight(5)}}
      blurRadius={10}
      className=" ">
      {loading ? (
        <View />
      ) : (
        <>
          {isDataAvailable && questions?.length > 0 ? (
            <>
              <View className="flex-row items-center justify-center gap-x-4 px-4 mt-4 ">
                <View
                  style={{
                    height: 10,
                    backgroundColor: '#e0e0e0',
                    borderRadius: 10,
                    flex: 1,
                  }}>
                  <LinearGradient
                    colors={[Colors.BlueCrayola, Colors.Malachite]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={{
                      height: '100%',
                      width: `${progress}%`,
                      backgroundColor: '#4caf50', // Green color for the filled portion
                      borderRadius: 10,
                    }}
                  />
                </View>
                {currentIndex != questions.length - 1 ? (
                  <Pressable onPress={() => dispatch(skipQuestion())}>
                    <CustomText
                      style={{
                        color: Colors.primary,
                        fontSize: responsiveFontSize(2),
                      }}
                      variant="small"
                      fontWeight="semibold">
                      Skip
                    </CustomText>
                  </Pressable>
                ) : null}
              </View>

              <ScrollView
                contentContainerStyle={{justifyContent: 'center', flex: 1}}>
                {/* Progress Bar */}
                <View className="flex-1 w-[94%]  mx-auto py-5 ">
                  {/* Question Component */}
                  <ScrollView showsVerticalScrollIndicator={false}>
                    <View
                      className=" mb-3  justify-center items-center  "
                      style={{
                        width: '97%',
                        marginHorizontal: 'auto',
                        alignSelf: 'center',
                      }}>
                      {currentQuestion &&
                        renderQuestionList[currentIndex].renderQuestion}
                    </View>
                  </ScrollView>

                  {currentIndex >= questions.length - 1 ? (
                    <View className="">
                      <ButtonLinear
                        colors={[Colors.primary, Colors.BlueCrayola]}
                        white
                        title={'Submit'}
                        onPress={onSubmit}
                        loading={submitLoader}
                        children={
                          <ArrowRightIcon
                            color={'white'}
                            size={16}
                            style={{marginLeft: 5}}
                          />
                        }
                        style={{
                          marginTop: scale(2),
                          borderRadius: responsiveWidth(4),
                          height: responsiveHeight(7.5),
                          width: '100%',
                        }}
                      />
                    </View>
                  ) : (
                    <>
                      <View className="flex-row justify-between items-center pt-5 px-2">
                        {/* {currentIndex !== 0 && (
                  <Pressable
                    onPress={() => dispatch(prevQuestion())}
                    disabled={currentIndex === 0}
                    style={{
                      height: responsiveHeight(7.5),
                      width: responsiveWidth(20),
                    }}
                    className={`justify-center items-center rounded-xl ${theme.bgClass}`}>
                    <Text>
                      <ChevronLeft
                        name="left"
                        size={responsiveFontSize(2.5)}
                        color={theme.headingText}
                      />
                    </Text>
                  </Pressable>
                )} */}
                        <ButtonLinear
                           colors={[Colors.primary,Colors.BlueCrayola]}
                          white
                          title={'Continue'}
                          onPress={() => dispatch(nextQuestion())}
                          disabled={currentIndex >= questions.length - 1}
                          children={
                            <ArrowRightIcon
                              color={'white'}
                              size={16}
                              style={{marginLeft: 5}}
                            />
                          }
                          style={{
                            marginTop: scale(2),
                            borderRadius: responsiveWidth(4),
                            height: responsiveHeight(7.5),
                            width: responsiveWidth(90),
                          }}
                        />
                      </View>
                    </>
                  )}
                </View>
                <Toast config={toastConfig} position="bottom" />
              </ScrollView>
            </>
          ) : null}

          {isDataAvailable && questions?.length === 0 && (
            <View className="flex-1 justify-center items-center">
              <CustomText
                style={{fontSize: responsiveFontSize(2.5), color: Colors.Red}}
                variant="small"
                fontWeight="semibold">
                No questions available
              </CustomText>
            </View>
          )}
        </>
      )}

      <Toast config={toastConfig} />
      {loading && <Loader loading={loading} />}
    </ImageBackground>
  );
};

export default memo(HealthAssessmentScreen);
