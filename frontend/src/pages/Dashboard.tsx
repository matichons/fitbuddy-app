import { useState, useEffect } from 'react';
import { 
  Activity, 
  Flame, 
  Target, 
  TrendingUp,
  Dumbbell,
  Apple,
  Clock
} from 'lucide-react';

export default function Dashboard() {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('สวัสดีตอนเช้า');
    else if (hour < 17) setGreeting('สวัสดีตอนบ่าย');
    else setGreeting('สวัสดีตอนเย็น');
  }, []);

  const stats = [
    { 
      icon: Flame, 
      label: 'แคลอรี่วันนี้', 
      value: '1,850', 
      unit: 'kcal',
      gradient: 'from-orange-400 to-red-500'
    },
    { 
      icon: Activity, 
      label: 'การออกกำลังกาย', 
      value: '45', 
      unit: 'นาที',
      gradient: 'from-green-400 to-emerald-600'
    },
    { 
      icon: Target, 
      label: 'เป้าหมายสัปดาห์', 
      value: '4/5', 
      unit: 'วัน',
      gradient: 'from-blue-400 to-indigo-600'
    },
    { 
      icon: TrendingUp, 
      label: 'BMI ปัจจุบัน', 
      value: '22.5', 
      unit: 'ปกติ',
      gradient: 'from-purple-400 to-pink-600'
    },
  ];

  const todayWorkouts = [
    { name: 'วิดพื้น', sets: 3, reps: '15 ครั้ง', done: true },
    { name: 'สควอท', sets: 3, reps: '20 ครั้ง', done: true },
    { name: 'แพลงค์', sets: 3, reps: '30 วินาที', done: false },
    { name: 'เบอร์พี', sets: 2, reps: '10 ครั้ง', done: false },
  ];

  const upcomingMeals = [
    { time: '07:00', name: 'อาหารเช้า', items: 'ข้าวโอ๊ต, ไข่ต้ม, กล้วย' },
    { time: '12:00', name: 'อาหารกลางวัน', items: 'อกไก่ย่าง, ข้าวกล้อง, ผักสด' },
    { time: '18:00', name: 'อาหารเย็น', items: 'ปลาแซลมอน, ควินัว, บร็อคโคลี่' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {greeting}! 👋
            </h1>
            <p className="text-gray-500 mt-1">
              มาเริ่มต้นวันใหม่ด้วยการออกกำลังกายกันเถอะ
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">วันนี้</p>
              <p className="font-semibold text-gray-800">
                {new Date().toLocaleDateString('th-TH', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className={`stat-card bg-gradient-to-br ${stat.gradient}`}
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="w-8 h-8 opacity-80" />
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                วันนี้
              </span>
            </div>
            <div>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm opacity-80">{stat.label}</p>
              <p className="text-xs opacity-60 mt-1">{stat.unit}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Workout */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">การออกกำลังกายวันนี้</h2>
              <p className="text-sm text-gray-500">Upper Body Day</p>
            </div>
          </div>

          <div className="space-y-3">
            {todayWorkouts.map((workout, index) => (
              <div 
                key={index}
                className={`exercise-card flex items-center justify-between ${
                  workout.done ? 'bg-green-50 border-green-200' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    workout.done 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {workout.done ? '✓' : index + 1}
                  </div>
                  <div>
                    <p className={`font-medium ${workout.done ? 'text-green-700' : 'text-gray-800'}`}>
                      {workout.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {workout.sets} เซ็ต × {workout.reps}
                    </p>
                  </div>
                </div>
                <button className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  workout.done 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                }`}>
                  {workout.done ? 'เสร็จแล้ว' : 'เริ่มเลย'}
                </button>
              </div>
            ))}
          </div>

          <button className="btn-primary w-full mt-6">
            ดูโปรแกรมทั้งหมด
          </button>
        </div>

        {/* Nutrition Plan */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Apple className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">แผนอาหารวันนี้</h2>
              <p className="text-sm text-gray-500">1,850 แคลอรี่</p>
            </div>
          </div>

          <div className="space-y-4">
            {upcomingMeals.map((meal, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">{meal.time}</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{meal.name}</p>
                  <p className="text-sm text-gray-500 mt-1">{meal.items}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="btn-secondary w-full mt-6">
            ดูแผนอาหารทั้งหมด
          </button>
        </div>
      </div>

      {/* Motivation */}
      <div className="card bg-gradient-to-r from-fitness-purple to-fitness-pink text-white">
        <div className="flex items-center gap-4">
          <div className="text-6xl">🎯</div>
          <div>
            <h3 className="text-xl font-bold">คำคมวันนี้</h3>
            <p className="text-lg opacity-90 mt-2">
              "ร่างกายของคุณสามารถทำได้มากกว่าที่คุณคิด แค่ต้องเชื่อมั่นในตัวเอง"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
