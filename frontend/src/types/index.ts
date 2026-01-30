export interface UserProfile {
  id?: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height_cm: number;
  weight_kg: number;
  fitness_goal: 'lose_weight' | 'build_muscle' | 'maintain_health' | 'increase_endurance';
  activity_level: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
}

export interface BmiRequest {
  height_cm: number;
  weight_kg: number;
}

export interface BmiResponse {
  bmi: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
  recommended_exercises: ExerciseRecommendation[];
  advice: string;
}

export interface ExerciseRecommendation {
  body_part: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  name_th: string;
  description: string;
  sets: number;
  reps: string;
  rest_seconds: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  calories_per_set: number;
}

export interface WorkoutPlanRequest {
  user_profile: UserProfile;
  days_per_week: number;
  session_duration_minutes: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  days: WorkoutDay[];
  total_weeks: number;
}

export interface WorkoutDay {
  day_number: number;
  day_name: string;
  focus: string;
  exercises: Exercise[];
  total_duration_minutes: number;
  rest_between_exercises_seconds: number;
}

export interface NutritionPlanRequest {
  user_profile: UserProfile;
  dietary_restrictions: string[];
  meals_per_day: number;
}

export interface NutritionPlan {
  id: string;
  daily_calories: number;
  macros: Macros;
  meals: Meal[];
  tips: string[];
}

export interface Macros {
  protein_grams: number;
  carbs_grams: number;
  fat_grams: number;
  fiber_grams: number;
}

export interface Meal {
  name: string;
  name_th: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  foods: Food[];
}

export interface Food {
  name: string;
  name_th: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Reminder {
  id: string;
  title: string;
  message: string;
  reminder_type: 'workout' | 'meal' | 'water' | 'rest';
  time: string;
  days: string[];
  enabled: boolean;
}

export interface CreateReminderRequest {
  title: string;
  message: string;
  reminder_type: 'workout' | 'meal' | 'water' | 'rest';
  time: string;
  days: string[];
}
