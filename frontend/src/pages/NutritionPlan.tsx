import { useState } from 'react';
import { Utensils, Flame, Beef, Wheat, Droplets, Leaf, ChevronDown, ChevronUp } from 'lucide-react';
import type { NutritionPlan as NutritionPlanType, UserProfile } from '../types';
import { generateNutritionPlan } from '../api/fitness';

const defaultProfile: UserProfile = {
  name: 'ผู้ใช้',
  age: 25,
  gender: 'male',
  height_cm: 170,
  weight_kg: 70,
  fitness_goal: 'maintain_health',
  activity_level: 'moderately_active'
};

export default function NutritionPlan() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [mealsPerDay, setMealsPerDay] = useState(3);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [nutritionPlan, setNutritionPlan] = useState<NutritionPlanType | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedMeal, setExpandedMeal] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(true);

  const restrictionOptions = [
    { id: 'vegetarian', label: 'มังสวิรัติ' },
    { id: 'vegan', label: 'วีแกน' },
    { id: 'halal', label: 'ฮาลาล' },
    { id: 'no_pork', label: 'ไม่ทานหมู' },
    { id: 'no_seafood', label: 'ไม่ทานอาหารทะเล' },
    { id: 'gluten_free', label: 'ไม่มีกลูเตน' },
    { id: 'lactose_free', label: 'ไม่มีแลคโตส' },
  ];

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const plan = await generateNutritionPlan({
        user_profile: profile,
        dietary_restrictions: dietaryRestrictions,
        meals_per_day: mealsPerDay
      });
      setNutritionPlan(plan);
      setShowForm(false);
    } catch (error) {
      // Fallback to local generation
      setNutritionPlan(generateLocalPlan());
      setShowForm(false);
    } finally {
      setLoading(false);
    }
  };

  const generateLocalPlan = (): NutritionPlanType => {
    const bmr = profile.gender === 'male'
      ? 88.362 + (13.397 * profile.weight_kg) + (4.799 * profile.height_cm) - (5.677 * profile.age)
      : 447.593 + (9.247 * profile.weight_kg) + (3.098 * profile.height_cm) - (4.330 * profile.age);
    
    const activityMultiplier = {
      sedentary: 1.2,
      lightly_active: 1.375,
      moderately_active: 1.55,
      very_active: 1.725,
      extra_active: 1.9
    };

    const tdee = bmr * activityMultiplier[profile.activity_level];
    const dailyCalories = Math.round(
      profile.fitness_goal === 'lose_weight' ? tdee * 0.8 :
      profile.fitness_goal === 'build_muscle' ? tdee * 1.1 : tdee
    );

    const protein = Math.round(profile.weight_kg * 1.6);
    const fat = Math.round(dailyCalories * 0.25 / 9);
    const carbs = Math.round((dailyCalories - (protein * 4) - (fat * 9)) / 4);

    return {
      id: 'local-plan',
      daily_calories: dailyCalories,
      macros: {
        protein_grams: protein,
        carbs_grams: carbs,
        fat_grams: fat,
        fiber_grams: 25
      },
      meals: [
        {
          name: 'Breakfast',
          name_th: 'อาหารเช้า',
          meal_type: 'breakfast',
          calories: Math.round(dailyCalories * 0.3),
          foods: [
            { name: 'Oatmeal', name_th: 'ข้าวโอ๊ต', portion: '1 ถ้วย', calories: 150, protein: 5, carbs: 27, fat: 3 },
            { name: 'Eggs', name_th: 'ไข่ต้ม', portion: '2 ฟอง', calories: 140, protein: 12, carbs: 1, fat: 10 },
            { name: 'Banana', name_th: 'กล้วย', portion: '1 ลูก', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 }
          ]
        },
        {
          name: 'Lunch',
          name_th: 'อาหารกลางวัน',
          meal_type: 'lunch',
          calories: Math.round(dailyCalories * 0.35),
          foods: [
            { name: 'Grilled Chicken', name_th: 'อกไก่ย่าง', portion: '150g', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
            { name: 'Brown Rice', name_th: 'ข้าวกล้อง', portion: '1 ถ้วย', calories: 216, protein: 5, carbs: 45, fat: 1.8 },
            { name: 'Mixed Vegetables', name_th: 'ผักรวม', portion: '1 ถ้วย', calories: 50, protein: 2, carbs: 10, fat: 0.5 }
          ]
        },
        {
          name: 'Dinner',
          name_th: 'อาหารเย็น',
          meal_type: 'dinner',
          calories: Math.round(dailyCalories * 0.35),
          foods: [
            { name: 'Salmon', name_th: 'ปลาแซลมอน', portion: '150g', calories: 280, protein: 25, carbs: 0, fat: 18 },
            { name: 'Quinoa', name_th: 'ควินัว', portion: '1 ถ้วย', calories: 222, protein: 8, carbs: 39, fat: 3.5 },
            { name: 'Broccoli', name_th: 'บร็อคโคลี่นึ่ง', portion: '1 ถ้วย', calories: 55, protein: 3.7, carbs: 11, fat: 0.6 }
          ]
        }
      ],
      tips: [
        'ดื่มน้ำอย่างน้อย 8 แก้วต่อวัน',
        'ทานอาหารเช้าทุกวัน',
        'ทานผักและผลไม้หลากสี',
        'หลีกเลี่ยงอาหารแปรรูปและน้ำตาล',
        'ทานโปรตีนทุกมื้อ'
      ]
    };
  };

  const getMealIcon = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return '🍳';
      case 'lunch': return '🍱';
      case 'dinner': return '🥗';
      case 'snack': return '🍎';
      default: return '🍽️';
    }
  };

  const toggleRestriction = (id: string) => {
    setDietaryRestrictions(prev =>
      prev.includes(id)
        ? prev.filter(r => r !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Utensils className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">แผนอาหาร</h1>
            <p className="text-gray-500">วางแผนอาหารที่เหมาะกับเป้าหมายของคุณ</p>
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">ตั้งค่าแผนอาหารของคุณ</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">อายุ</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">เพศ</label>
              <select
                value={profile.gender}
                onChange={(e) => setProfile({ ...profile, gender: e.target.value as 'male' | 'female' | 'other' })}
                className="input-field"
              >
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
                <option value="other">อื่นๆ</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ส่วนสูง (ซม.)</label>
              <input
                type="number"
                value={profile.height_cm}
                onChange={(e) => setProfile({ ...profile, height_cm: parseFloat(e.target.value) })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">น้ำหนัก (กก.)</label>
              <input
                type="number"
                value={profile.weight_kg}
                onChange={(e) => setProfile({ ...profile, weight_kg: parseFloat(e.target.value) })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">เป้าหมาย</label>
              <select
                value={profile.fitness_goal}
                onChange={(e) => setProfile({ ...profile, fitness_goal: e.target.value as UserProfile['fitness_goal'] })}
                className="input-field"
              >
                <option value="lose_weight">ลดน้ำหนัก</option>
                <option value="build_muscle">สร้างกล้ามเนื้อ</option>
                <option value="maintain_health">รักษาสุขภาพ</option>
                <option value="increase_endurance">เพิ่มความอดทน</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ระดับกิจกรรม</label>
              <select
                value={profile.activity_level}
                onChange={(e) => setProfile({ ...profile, activity_level: e.target.value as UserProfile['activity_level'] })}
                className="input-field"
              >
                <option value="sedentary">นั่งทำงานเป็นส่วนใหญ่</option>
                <option value="lightly_active">ออกกำลังกายเบาๆ</option>
                <option value="moderately_active">ออกกำลังกายปานกลาง</option>
                <option value="very_active">ออกกำลังกายหนัก</option>
                <option value="extra_active">ออกกำลังกายหนักมาก</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">จำนวนมื้อต่อวัน</label>
              <select
                value={mealsPerDay}
                onChange={(e) => setMealsPerDay(parseInt(e.target.value))}
                className="input-field"
              >
                <option value="3">3 มื้อ</option>
                <option value="4">4 มื้อ (รวมของว่าง)</option>
                <option value="5">5 มื้อ</option>
                <option value="6">6 มื้อ</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">ข้อจำกัดด้านอาหาร</label>
            <div className="flex flex-wrap gap-2">
              {restrictionOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleRestriction(option.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    dietaryRestrictions.includes(option.id)
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGeneratePlan}
            disabled={loading}
            className="btn-primary w-full mt-6"
          >
            {loading ? 'กำลังสร้างแผนอาหาร...' : 'สร้างแผนอาหาร'}
          </button>
        </div>
      )}

      {/* Nutrition Plan */}
      {nutritionPlan && (
        <>
          {/* Macros Overview */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">ภาพรวมโภชนาการประจำวัน</h2>
              <button
                onClick={() => setShowForm(true)}
                className="btn-secondary"
              >
                แก้ไขแผน
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl text-white">
                <Flame className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{nutritionPlan.daily_calories}</p>
                <p className="text-sm opacity-80">แคลอรี่</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-red-400 to-pink-500 rounded-xl text-white">
                <Beef className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{nutritionPlan.macros.protein_grams}g</p>
                <p className="text-sm opacity-80">โปรตีน</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl text-white">
                <Wheat className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{nutritionPlan.macros.carbs_grams}g</p>
                <p className="text-sm opacity-80">คาร์โบไฮเดรต</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl text-white">
                <Droplets className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{nutritionPlan.macros.fat_grams}g</p>
                <p className="text-sm opacity-80">ไขมัน</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl text-white">
                <Leaf className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{nutritionPlan.macros.fiber_grams}g</p>
                <p className="text-sm opacity-80">ไฟเบอร์</p>
              </div>
            </div>
          </div>

          {/* Meals */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-6">มื้ออาหาร</h2>

            <div className="space-y-4">
              {nutritionPlan.meals.map((meal, idx) => (
                <div key={idx} className="border-2 border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedMeal(expandedMeal === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{getMealIcon(meal.meal_type)}</span>
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">{meal.name_th}</p>
                        <p className="text-sm text-gray-500">{meal.calories} แคลอรี่</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">{meal.foods.length} รายการ</span>
                      {expandedMeal === idx ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {expandedMeal === idx && (
                    <div className="p-4 space-y-3">
                      {meal.foods.map((food, foodIdx) => (
                        <div key={foodIdx} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{food.name_th}</p>
                            <p className="text-sm text-gray-500">{food.portion}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-800">{food.calories} kcal</p>
                            <div className="flex gap-2 text-xs text-gray-500">
                              <span>P:{food.protein}g</span>
                              <span>C:{food.carbs}g</span>
                              <span>F:{food.fat}g</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">💡 เคล็ดลับโภชนาการ</h2>
            <ul className="space-y-3">
              {nutritionPlan.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                    ✓
                  </span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
