import { useState, useEffect } from 'react';
import { Bell, Plus, Clock, Dumbbell, Utensils, Droplets, Moon, X, Check } from 'lucide-react';
import type { Reminder, CreateReminderRequest } from '../types';
import { getReminders, createReminder } from '../api/fitness';

const defaultReminders: Reminder[] = [
  {
    id: '1',
    title: 'ออกกำลังกายเช้า',
    message: 'ได้เวลาออกกำลังกายแล้ว! มาเริ่มวันใหม่ด้วยพลังงานดีๆ กันเถอะ 💪',
    reminder_type: 'workout',
    time: '07:00',
    days: ['monday', 'wednesday', 'friday'],
    enabled: true
  },
  {
    id: '2',
    title: 'ดื่มน้ำ',
    message: 'อย่าลืมดื่มน้ำนะ! 💧',
    reminder_type: 'water',
    time: '10:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    enabled: true
  },
  {
    id: '3',
    title: 'อาหารกลางวัน',
    message: 'ถึงเวลาทานอาหารกลางวันแล้ว 🍱',
    reminder_type: 'meal',
    time: '12:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    enabled: true
  },
  {
    id: '4',
    title: 'พักผ่อน',
    message: 'ได้เวลานอนพักผ่อนแล้ว 😴',
    reminder_type: 'rest',
    time: '22:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    enabled: true
  }
];

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>(defaultReminders);
  const [showModal, setShowModal] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [newReminder, setNewReminder] = useState<CreateReminderRequest>({
    title: '',
    message: '',
    reminder_type: 'workout',
    time: '08:00',
    days: []
  });

  const dayOptions = [
    { id: 'monday', label: 'จ.' },
    { id: 'tuesday', label: 'อ.' },
    { id: 'wednesday', label: 'พ.' },
    { id: 'thursday', label: 'พฤ.' },
    { id: 'friday', label: 'ศ.' },
    { id: 'saturday', label: 'ส.' },
    { id: 'sunday', label: 'อา.' }
  ];

  useEffect(() => {
    // Check notification permission
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }

    // Fetch reminders from API
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const data = await getReminders();
      setReminders(data);
    } catch (error) {
      // Use default reminders
      console.log('Using default reminders');
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        new Notification('FitBuddy', {
          body: 'การแจ้งเตือนเปิดใช้งานแล้ว! 🎉',
          icon: '/vite.svg'
        });
      }
    }
  };

  const toggleReminder = (id: string) => {
    setReminders(prev =>
      prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r)
    );
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const handleAddReminder = async () => {
    if (!newReminder.title || !newReminder.time || newReminder.days.length === 0) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    try {
      const reminder = await createReminder(newReminder);
      setReminders(prev => [...prev, reminder]);
    } catch (error) {
      // Create locally
      const localReminder: Reminder = {
        id: Date.now().toString(),
        ...newReminder,
        enabled: true
      };
      setReminders(prev => [...prev, localReminder]);
    }

    setShowModal(false);
    setNewReminder({
      title: '',
      message: '',
      reminder_type: 'workout',
      time: '08:00',
      days: []
    });
  };

  const toggleDay = (day: string) => {
    setNewReminder(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  const getReminderTypeIcon = (type: string) => {
    switch (type) {
      case 'workout': return <Dumbbell className="w-5 h-5" />;
      case 'meal': return <Utensils className="w-5 h-5" />;
      case 'water': return <Droplets className="w-5 h-5" />;
      case 'rest': return <Moon className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const getReminderTypeColor = (type: string) => {
    switch (type) {
      case 'workout': return 'bg-green-100 text-green-600';
      case 'meal': return 'bg-orange-100 text-orange-600';
      case 'water': return 'bg-blue-100 text-blue-600';
      case 'rest': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getReminderTypeLabel = (type: string) => {
    switch (type) {
      case 'workout': return 'ออกกำลังกาย';
      case 'meal': return 'มื้ออาหาร';
      case 'water': return 'ดื่มน้ำ';
      case 'rest': return 'พักผ่อน';
      default: return type;
    }
  };

  const getDayLabel = (day: string) => {
    const labels: Record<string, string> = {
      monday: 'จ.',
      tuesday: 'อ.',
      wednesday: 'พ.',
      thursday: 'พฤ.',
      friday: 'ศ.',
      saturday: 'ส.',
      sunday: 'อา.'
    };
    return labels[day] || day;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">การแจ้งเตือน</h1>
              <p className="text-gray-500">ตั้งเวลาแจ้งเตือนเพื่อไม่พลาดการออกกำลังกาย</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            เพิ่มการแจ้งเตือน
          </button>
        </div>
      </div>

      {/* Notification Permission */}
      {notificationPermission !== 'granted' && (
        <div className="card bg-yellow-50 border-2 border-yellow-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-800">เปิดใช้งานการแจ้งเตือน</p>
                <p className="text-sm text-yellow-700">
                  อนุญาตการแจ้งเตือนเพื่อรับการเตือนตามเวลาที่ตั้งไว้
                </p>
              </div>
            </div>
            <button
              onClick={requestNotificationPermission}
              className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              อนุญาต
            </button>
          </div>
        </div>
      )}

      {/* Reminders List */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">รายการแจ้งเตือน</h2>

        <div className="space-y-4">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                reminder.enabled
                  ? 'border-gray-100 bg-white'
                  : 'border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getReminderTypeColor(reminder.reminder_type)}`}>
                  {getReminderTypeIcon(reminder.reminder_type)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{reminder.title}</h3>
                  <p className="text-sm text-gray-500">{reminder.message}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {reminder.time}
                    </span>
                    <div className="flex gap-1">
                      {reminder.days.map(day => (
                        <span
                          key={day}
                          className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full text-xs flex items-center justify-center font-medium"
                        >
                          {getDayLabel(day)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`w-14 h-7 rounded-full transition-all ${
                    reminder.enabled ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                    reminder.enabled ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </button>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {reminders.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Bell className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>ยังไม่มีการแจ้งเตือน</p>
            <p className="text-sm">กดปุ่มด้านบนเพื่อเพิ่มการแจ้งเตือนใหม่</p>
          </div>
        )}
      </div>

      {/* Add Reminder Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">เพิ่มการแจ้งเตือนใหม่</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ประเภท</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { type: 'workout' as const, icon: Dumbbell, label: 'ออกกำลังกาย' },
                    { type: 'meal' as const, icon: Utensils, label: 'อาหาร' },
                    { type: 'water' as const, icon: Droplets, label: 'ดื่มน้ำ' },
                    { type: 'rest' as const, icon: Moon, label: 'พักผ่อน' }
                  ].map(({ type, icon: Icon, label }) => (
                    <button
                      key={type}
                      onClick={() => setNewReminder({ ...newReminder, reminder_type: type })}
                      className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                        newReminder.reminder_type === type
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อการแจ้งเตือน</label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                  placeholder="เช่น ออกกำลังกายเช้า"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ข้อความ</label>
                <input
                  type="text"
                  value={newReminder.message}
                  onChange={(e) => setNewReminder({ ...newReminder, message: e.target.value })}
                  placeholder="เช่น ได้เวลาออกกำลังกายแล้ว!"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">เวลา</label>
                <input
                  type="time"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">วันที่แจ้งเตือน</label>
                <div className="flex gap-2">
                  {dayOptions.map((day) => (
                    <button
                      key={day.id}
                      onClick={() => toggleDay(day.id)}
                      className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                        newReminder.days.includes(day.id)
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleAddReminder}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
