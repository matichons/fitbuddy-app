import { useState } from 'react';
import { Dumbbell, Calendar, Clock, Target, ChevronDown, ChevronUp } from 'lucide-react';
import type { WorkoutPlan as WorkoutPlanType, UserProfile } from '../types';
import { generateWorkoutPlan } from '../api/fitness';

const defaultProfile: UserProfile = {
  name: 'ผู้ใช้',
  age: 25,
  gender: 'male',
  height_cm: 170,
  weight_kg: 70,
  fitness_goal: 'maintain_health',
  activity_level: 'moderately_active'
};

export default function WorkoutPlan() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [sessionDuration, setSessionDuration] = useState(45);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanType | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(true);

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const plan = await generateWorkoutPlan({
        user_profile: profile,
        days_per_week: daysPerWeek,
        session_duration_minutes: sessionDuration
      });
      setWorkoutPlan(plan);
      setShowForm(false);
    } catch (error) {
      // Fallback to local generation
      setWorkoutPlan(generateLocalPlan());
      setShowForm(false);
    } finally {
      setLoading(false);
    }
  };

  const generateLocalPlan = (): WorkoutPlanType => {
    const days = [];
    const focuses = ['Upper Body', 'Lower Body', 'Cardio & Core', 'Full Body', 'Active Recovery'];
    const dayNames = ['วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์', 'วันอาทิตย์'];

    for (let i = 0; i < daysPerWeek; i++) {
      days.push({
        day_number: i + 1,
        day_name: dayNames[i],
        focus: focuses[i % focuses.length],
        exercises: [
          {
            name: 'Warm-up',
            name_th: 'อบอุ่นร่างกาย',
            description: 'เตรียมร่างกายก่อนออกกำลังกาย',
            sets: 1,
            reps: '5 นาที',
            rest_seconds: 0,
            difficulty: 'beginner' as const,
            calories_per_set: 30
          },
          {
            name: 'Push-ups',
            name_th: 'วิดพื้น',
            description: 'ท่าพื้นฐานสำหรับหน้าอกและแขน',
            sets: 3,
            reps: '12-15 ครั้ง',
            rest_seconds: 60,
            difficulty: 'beginner' as const,
            calories_per_set: 15
          },
          {
            name: 'Squats',
            name_th: 'สควอท',
            description: 'ท่าพื้นฐานสำหรับขาและสะโพก',
            sets: 3,
            reps: '15-20 ครั้ง',
            rest_seconds: 60,
            difficulty: 'beginner' as const,
            calories_per_set: 25
          },
          {
            name: 'Plank',
            name_th: 'แพลงค์',
            description: 'ท่าเสริมสร้างกล้ามเนื้อแกนกลาง',
            sets: 3,
            reps: '30 วินาที',
            rest_seconds: 45,
            difficulty: 'beginner' as const,
            calories_per_set: 15
          }
        ],
        total_duration_minutes: sessionDuration,
        rest_between_exercises_seconds: 60
      });
    }

    return {
      id: 'local-plan',
      name: 'โปรแกรมออกกำลังกายส่วนบุคคล',
      description: `โปรแกรมออกกำลังกาย ${daysPerWeek} วันต่อสัปดาห์`,
      days,
      total_weeks: 8
    };
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'เริ่มต้น';
      case 'intermediate': return 'ปานกลาง';
      case 'advanced': return 'ขั้นสูง';
      default: return difficulty;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">โปรแกรมออกกำลังกาย</h1>
            <p className="text-gray-500">สร้างโปรแกรมออกกำลังกายที่เหมาะกับคุณ</p>
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">ตั้งค่าโปรแกรมของคุณ</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อ</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="input-field"
              />
            </div>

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
                <option value="lightly_active">ออกกำลังกายเบาๆ 1-3 วัน/สัปดาห์</option>
                <option value="moderately_active">ออกกำลังกายปานกลาง 3-5 วัน/สัปดาห์</option>
                <option value="very_active">ออกกำลังกายหนัก 6-7 วัน/สัปดาห์</option>
                <option value="extra_active">ออกกำลังกายหนักมากหรือเป็นนักกีฬา</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                จำนวนวันต่อสัปดาห์
              </label>
              <input
                type="range"
                min="1"
                max="7"
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(parseInt(e.target.value))}
                className="w-full"
              />
              <p className="text-center text-lg font-semibold text-primary-600 mt-2">{daysPerWeek} วัน</p>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4" />
                ระยะเวลาต่อครั้ง (นาที)
              </label>
              <input
                type="range"
                min="15"
                max="120"
                step="15"
                value={sessionDuration}
                onChange={(e) => setSessionDuration(parseInt(e.target.value))}
                className="w-full"
              />
              <p className="text-center text-lg font-semibold text-primary-600 mt-2">{sessionDuration} นาที</p>
            </div>
          </div>

          <button
            onClick={handleGeneratePlan}
            disabled={loading}
            className="btn-primary w-full mt-6"
          >
            {loading ? 'กำลังสร้างโปรแกรม...' : 'สร้างโปรแกรมออกกำลังกาย'}
          </button>
        </div>
      )}

      {/* Workout Plan */}
      {workoutPlan && (
        <>
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{workoutPlan.name}</h2>
                <p className="text-gray-500">{workoutPlan.description}</p>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="btn-secondary"
              >
                แก้ไขโปรแกรม
              </button>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {workoutPlan.days.length} วันต่อสัปดาห์
              </span>
              <span className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                {workoutPlan.total_weeks} สัปดาห์
              </span>
            </div>

            <div className="space-y-4">
              {workoutPlan.days.map((day) => (
                <div key={day.day_number} className="border-2 border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedDay(expandedDay === day.day_number ? null : day.day_number)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold">
                        {day.day_number}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">{day.day_name}</p>
                        <p className="text-sm text-gray-500">{day.focus}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">{day.exercises.length} ท่า</span>
                      <span className="text-sm text-gray-500">{day.total_duration_minutes} นาที</span>
                      {expandedDay === day.day_number ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {expandedDay === day.day_number && (
                    <div className="p-4 space-y-3">
                      {day.exercises.map((exercise, idx) => (
                        <div key={idx} className="exercise-card">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-gray-800">{exercise.name_th}</h4>
                              <p className="text-sm text-gray-500">{exercise.name}</p>
                              <p className="text-sm text-gray-600 mt-2">{exercise.description}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                              {getDifficultyLabel(exercise.difficulty)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-4 text-xs">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                              {exercise.sets} เซ็ต
                            </span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                              {exercise.reps}
                            </span>
                            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                              พัก {exercise.rest_seconds} วินาที
                            </span>
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                              ~{exercise.calories_per_set * exercise.sets} kcal
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
