const API_BASE = '/api';

export async function calculateBmi(height_cm: number, weight_kg: number) {
  const response = await fetch(`${API_BASE}/bmi`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ height_cm, weight_kg }),
  });
  if (!response.ok) throw new Error('Failed to calculate BMI');
  return response.json();
}

export async function generateWorkoutPlan(request: {
  user_profile: {
    name: string;
    age: number;
    gender: string;
    height_cm: number;
    weight_kg: number;
    fitness_goal: string;
    activity_level: string;
  };
  days_per_week: number;
  session_duration_minutes: number;
}) {
  const response = await fetch(`${API_BASE}/workout-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('Failed to generate workout plan');
  return response.json();
}

export async function generateNutritionPlan(request: {
  user_profile: {
    name: string;
    age: number;
    gender: string;
    height_cm: number;
    weight_kg: number;
    fitness_goal: string;
    activity_level: string;
  };
  dietary_restrictions: string[];
  meals_per_day: number;
}) {
  const response = await fetch(`${API_BASE}/nutrition-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('Failed to generate nutrition plan');
  return response.json();
}

export async function getReminders() {
  const response = await fetch(`${API_BASE}/reminders`);
  if (!response.ok) throw new Error('Failed to get reminders');
  return response.json();
}

export async function createReminder(request: {
  title: string;
  message: string;
  reminder_type: string;
  time: string;
  days: string[];
}) {
  const response = await fetch(`${API_BASE}/reminders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('Failed to create reminder');
  return response.json();
}
