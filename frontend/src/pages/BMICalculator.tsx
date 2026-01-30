import { useState } from 'react';
import { Calculator, Scale, Ruler, Info, Activity } from 'lucide-react';
import type { BmiResponse, ExerciseRecommendation } from '../types';
import { calculateBmi } from '../api/fitness';

export default function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<BmiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    if (!height || !weight) {
      setError('กรุณากรอกส่วนสูงและน้ำหนัก');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await calculateBmi(parseFloat(height), parseFloat(weight));
      setResult(data);
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการคำนวณ กรุณาลองใหม่อีกครั้ง');
      // Fallback to local calculation
      const bmi = parseFloat(weight) / Math.pow(parseFloat(height) / 100, 2);
      const category = bmi < 18.5 ? 'underweight' : bmi < 25 ? 'normal' : bmi < 30 ? 'overweight' : 'obese';
      setResult({
        bmi: Math.round(bmi * 100) / 100,
        category,
        recommended_exercises: getLocalExercises(category),
        advice: getLocalAdvice(category)
      });
    } finally {
      setLoading(false);
    }
  };

  const getLocalAdvice = (category: string): string => {
    switch (category) {
      case 'underweight':
        return 'น้ำหนักต่ำกว่าเกณฑ์: ควรเน้นการออกกำลังกายเพื่อสร้างกล้ามเนื้อและรับประทานอาหารที่มีโปรตีนสูง';
      case 'normal':
        return 'น้ำหนักปกติ: รักษาการออกกำลังกายสม่ำเสมอและรับประทานอาหารที่สมดุล';
      case 'overweight':
        return 'น้ำหนักเกิน: ควรเน้นการออกกำลังกายแบบคาร์ดิโอและควบคุมอาหาร';
      case 'obese':
        return 'โรคอ้วน: ควรเริ่มด้วยการออกกำลังกายแบบแรงกระแทกต่ำ และปรึกษาแพทย์';
      default:
        return '';
    }
  };

  const getLocalExercises = (category: string): ExerciseRecommendation[] => {
    const exercises: ExerciseRecommendation[] = [
      {
        body_part: 'full_body',
        exercises: [
          {
            name: 'Walking',
            name_th: 'เดิน',
            description: 'เดินเร็วเพื่อเพิ่มอัตราการเต้นหัวใจ',
            sets: 1,
            reps: '30 นาที',
            rest_seconds: 0,
            difficulty: 'beginner',
            calories_per_set: 150
          },
          {
            name: 'Squats',
            name_th: 'สควอท',
            description: 'ท่าสควอทพื้นฐานสำหรับขาและสะโพก',
            sets: 3,
            reps: '15 ครั้ง',
            rest_seconds: 60,
            difficulty: 'beginner',
            calories_per_set: 25
          },
          {
            name: 'Push-ups',
            name_th: 'วิดพื้น',
            description: 'วิดพื้นสำหรับหน้าอกและแขน',
            sets: 3,
            reps: '10-15 ครั้ง',
            rest_seconds: 60,
            difficulty: 'beginner',
            calories_per_set: 15
          }
        ]
      }
    ];
    return exercises;
  };

  const getBmiColor = (category: string) => {
    switch (category) {
      case 'underweight': return 'text-blue-600 bg-blue-100';
      case 'normal': return 'text-green-600 bg-green-100';
      case 'overweight': return 'text-yellow-600 bg-yellow-100';
      case 'obese': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getBmiLabel = (category: string) => {
    switch (category) {
      case 'underweight': return 'น้ำหนักต่ำกว่าเกณฑ์';
      case 'normal': return 'น้ำหนักปกติ';
      case 'overweight': return 'น้ำหนักเกิน';
      case 'obese': return 'โรคอ้วน';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Calculator className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">คำนวณค่า BMI</h1>
            <p className="text-gray-500">ค้นหาค่าดัชนีมวลกายและรับคำแนะนำการออกกำลังกาย</p>
          </div>
        </div>
      </div>

      {/* Calculator Form */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">กรอกข้อมูลของคุณ</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Ruler className="w-4 h-4" />
              ส่วนสูง (เซนติเมตร)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="เช่น 170"
              className="input-field"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Scale className="w-4 h-4" />
              น้ำหนัก (กิโลกรัม)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="เช่น 65"
              className="input-field"
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl">
            {error}
          </div>
        )}

        <button
          onClick={handleCalculate}
          disabled={loading}
          className="btn-primary w-full mt-6"
        >
          {loading ? 'กำลังคำนวณ...' : 'คำนวณ BMI'}
        </button>
      </div>

      {/* BMI Result */}
      {result && (
        <>
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <Info className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-800">ผลการคำนวณ</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500 mb-2">ค่า BMI ของคุณ</p>
                <p className="text-5xl font-bold text-gray-800">{result.bmi}</p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500 mb-2">สถานะ</p>
                <span className={`inline-block px-4 py-2 rounded-full text-lg font-semibold ${getBmiColor(result.category)}`}>
                  {getBmiLabel(result.category)}
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <p className="text-blue-800">{result.advice}</p>
            </div>

            {/* BMI Scale */}
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">ตารางค่า BMI</p>
              <div className="h-4 rounded-full overflow-hidden flex">
                <div className="bg-blue-400 flex-1" title="ต่ำกว่าเกณฑ์ < 18.5"></div>
                <div className="bg-green-400 flex-1" title="ปกติ 18.5-24.9"></div>
                <div className="bg-yellow-400 flex-1" title="น้ำหนักเกิน 25-29.9"></div>
                <div className="bg-red-400 flex-1" title="อ้วน >= 30"></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>ต่ำกว่าเกณฑ์ (&lt;18.5)</span>
                <span>ปกติ (18.5-24.9)</span>
                <span>น้ำหนักเกิน (25-29.9)</span>
                <span>อ้วน (&gt;30)</span>
              </div>
            </div>
          </div>

          {/* Recommended Exercises */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-bold text-gray-800">ท่าออกกำลังกายที่แนะนำ</h2>
            </div>

            {result.recommended_exercises.map((rec, idx) => (
              <div key={idx} className="mb-6 last:mb-0">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 capitalize">
                  {rec.body_part.replace('_', ' ')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {rec.exercises.map((exercise, exIdx) => (
                    <div key={exIdx} className="exercise-card">
                      <h4 className="font-semibold text-gray-800">{exercise.name_th}</h4>
                      <p className="text-sm text-gray-500 mb-3">{exercise.name}</p>
                      <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                          {exercise.sets} เซ็ต
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                          {exercise.reps}
                        </span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full">
                          พัก {exercise.rest_seconds} วิ
                        </span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                          {exercise.calories_per_set} kcal/เซ็ต
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
