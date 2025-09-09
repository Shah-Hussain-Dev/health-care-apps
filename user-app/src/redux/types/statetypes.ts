export interface FoodLogByImage {
  id:number;
  image: string;
  food_name: string;
  nutritions: Nutritions;
  recommended_diet_plan: RecommendedDietPlan;
  timeStamp: string;
}

export interface Nutritions {
  calories: string;
  carbohydrates: string;
  fat: string;
  fiber: string;
  protein: string;
  sodium: string;
}

export interface RecommendedDietPlan {
  breakfast: string;
  dinner: string;
  lunch: string;
  snacks: string;
}

export interface FoodLog {
  n_id: number; // Change the type to number
  name: string;
  image:string;
  timeStamp: string;
  nutrition:{
    calories: number;
    fat: string;
    fiber: string;
    protein: string;
    sodium: string;
    carbohydrates: string;
  }
  recommended_diet_plan?:{
    breakfast: string;
    dinner: string;
    lunch: string;
    snacks: string;
  }
}

export interface FoodLogsState {
  foodLogs: FoodLog[];
  foodLogsImage:FoodLogByImage[]
}
