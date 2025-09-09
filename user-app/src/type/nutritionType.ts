export interface Nutrition {
    calories: string;
    carbohydrates: string;
    fat: string;
    fiber: string;
    protein: string;
    sodium: string;
  }
  
  export interface Meal {
    n_id: number;
    name: string;
    image: string;
    nutrition: Nutrition;
    timeStamp: string;
  }
  
  export interface MealTiming {
    id: number;
    title: string;
    icon: string;
    start_time: string;
    end_time: string;
    data: Meal[];
  }
  
 