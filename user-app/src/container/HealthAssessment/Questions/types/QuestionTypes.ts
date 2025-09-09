import { Answer } from "redux/reducers/healthAssessmentSlice";

 


  
  export interface QuestionAnswerProps {
    question: QuestionTypes;
    answer:Answer
  }

  export interface QuestionTypes {
    id:      number;
    text:    string;
    type:    string;
    subText: null;
    options: Option[];
  }
  
  export interface Option {
    id:          number;
    title:       string;
    description: string;
  }