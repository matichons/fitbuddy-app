import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Calculator, 
  Dumbbell, 
  Utensils, 
  Bell,
  Activity
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navItems = [
    { to: '/', icon: Home, label: 'หน้าหลัก' },
    { to: '/bmi', icon: Calculator, label: 'คำนวณ BMI' },
    { to: '/workout', icon: Dumbbell, label: 'โปรแกรมออกกำลังกาย' },
    { to: '/nutrition', icon: Utensils, label: 'แผนอาหาร' },
    { to: '/reminders', icon: Bell, label: 'แจ้งเตือน' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white/95 backdrop-blur-sm shadow-2xl p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-fitness-orange to-fitness-pink rounded-xl flex items-center justify-center">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">FitBuddy</h1>
            <p className="text-sm text-gray-500">ผู้ช่วยออกกำลังกาย</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-200">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl p-4 text-white">
            <p className="font-semibold mb-1">💪 เคล็ดลับวันนี้</p>
            <p className="text-sm opacity-90">
              การออกกำลังกายอย่างสม่ำเสมอช่วยเพิ่มพลังงานและลดความเครียด
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
