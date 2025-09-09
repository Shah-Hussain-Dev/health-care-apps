import { createSlice,PayloadAction } from "@reduxjs/toolkit";
import { showNotification } from "utils/toastNotification/notifications";

export interface Answer {
  question_id: number;
  answers_id:any;// To handle different answers_id types (text, number, boolean, etc.)
    type:string;
}

interface  HealthAssessmentState {
    answers: Answer[];
    currentIndex: number;
}

const initialState: HealthAssessmentState = {
    answers: [],
    currentIndex: 0
}

const assessmentSlice = createSlice({
    name: 'assessment',
    initialState,
    reducers: {
      setAnswer: (state, action: PayloadAction<Answer>) => {
        const existingAnswer = state.answers.find(
          (answer) => answer.question_id === action.payload.question_id
        );
        if (existingAnswer) {
          existingAnswer.answers_id = action.payload.answers_id;
          existingAnswer.type = action.payload.type;
        } else {
          state.answers.push(action.payload);
        }
      },
      nextQuestion: (state) => {
        const currentAnswer = state.answers[state.currentIndex];
        if (!currentAnswer || (currentAnswer.answers_id === null || currentAnswer.answers_id === undefined || currentAnswer.answers_id === '' || currentAnswer.answers_id === 0)) {
          // Handle the case where no option is selected (e.g., show an error message)
          showNotification('error', 'Error', 'Please enter any value');
          return; // Prevent moving to the next question
        }
        state.currentIndex += 1;
      },
      prevQuestion: (state) => {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
        }
      },
      skipQuestion: (state) => {
        state.currentIndex += 1;
      },
      skipNumbersOfQuestion: (state, action: PayloadAction<number>) => {
        state.currentIndex += action.payload;
      },
      previousNumberOfQuestion: (state, action: PayloadAction<number>) => {
        state.currentIndex -= action.payload;
      },
      resetQuestions: (state) => {
        state.currentIndex = 0;
        state.answers = [];
      }
    },
  });
  

  export const { setAnswer,resetQuestions, nextQuestion,previousNumberOfQuestion,skipNumbersOfQuestion, prevQuestion, skipQuestion } = assessmentSlice.actions;
  export default assessmentSlice.reducer