# 📋 Project Prompt - FitBuddy Fitness Web Application

## 🎯 คำขอเริ่มต้น (Original Request)

> "สร้าง webApp ให้หน่อยเป็น react + Rust ระบบออกกำลังกาย"

### ความต้องการหลัก
- **เป็นผู้ช่วยส่วนตัว** ในการออกกำลังกาย
- **ออกแบบโปรแกรมการออกกำลังกาย** พร้อมเวลาพักระหว่างเซ็ต
- **วางแผนโภชนาการ** ที่เหมาะสมกับเป้าหมาย
- **แนะนำท่าออกกำลังกาย** ตามค่า BMI
- **ระบบแจ้งเตือน** เพื่อไม่พลาดการออกกำลังกาย

---

## 🔄 การเปลี่ยนแปลง Backend (Backend Change Request)

> "เปลี่ยน backend เป็น golang ใช้ Fiber"
> "structure go hexagonal architecture"
> "ต่อ db เป็น PostgreSQL + GORM"

---

## 🏗️ สถาปัตยกรรมที่ใช้ (Architecture)

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React

### Backend (Hexagonal Architecture)
- **Language**: Go 1.21+
- **Framework**: Fiber (High-performance HTTP framework)
- **ORM**: GORM
- **Database**: PostgreSQL 15

### Hexagonal Architecture Pattern
```
┌─────────────────────────────────────────────────────────┐
│                    Primary Adapters                      │
│              (HTTP Handlers / Fiber Routes)              │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                        Ports                             │
│                    (Interfaces)                          │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                         Core                             │
│              (Domain Models + Services)                  │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                        Ports                             │
│                    (Interfaces)                          │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  Secondary Adapters                      │
│           (Repositories / GORM / PostgreSQL)             │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 โครงสร้างโปรเจค (Project Structure)

```
fitness-app/
├── frontend/                        # React Frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── fitness.ts          # API client
│   │   ├── components/
│   │   │   └── Layout.tsx          # Main layout with sidebar
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx       # หน้าหลัก
│   │   │   ├── BMICalculator.tsx   # คำนวณ BMI
│   │   │   ├── WorkoutPlan.tsx     # โปรแกรมออกกำลังกาย
│   │   │   ├── NutritionPlan.tsx   # แผนอาหาร
│   │   │   └── Reminders.tsx       # การแจ้งเตือน
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                         # Go Backend (Hexagonal)
│   ├── cmd/
│   │   └── api/
│   │       └── main.go             # Entry point
│   ├── internal/
│   │   ├── core/                   # Core Business Logic
│   │   │   ├── domain/             # Domain entities
│   │   │   │   ├── user.go
│   │   │   │   ├── bmi.go
│   │   │   │   ├── workout.go
│   │   │   │   ├── nutrition.go
│   │   │   │   └── reminder.go
│   │   │   ├── ports/              # Interfaces
│   │   │   │   ├── user.go
│   │   │   │   ├── bmi.go
│   │   │   │   ├── workout.go
│   │   │   │   ├── nutrition.go
│   │   │   │   └── reminder.go
│   │   │   └── services/           # Business logic
│   │   │       ├── bmi_service.go
│   │   │       ├── user_service.go
│   │   │       ├── workout_service.go
│   │   │       ├── nutrition_service.go
│   │   │       └── reminder_service.go
│   │   └── adapters/
│   │       ├── handlers/           # HTTP handlers
│   │       │   ├── bmi_handler.go
│   │       │   ├── user_handler.go
│   │       │   ├── workout_handler.go
│   │       │   ├── nutrition_handler.go
│   │       │   └── reminder_handler.go
│   │       └── repositories/       # Database repositories
│   │           ├── user_repository.go
│   │           ├── workout_repository.go
│   │           ├── nutrition_repository.go
│   │           └── reminder_repository.go
│   ├── pkg/
│   │   └── config/
│   │       └── database.go         # DB configuration
│   ├── go.mod
│   ├── Dockerfile
│   ├── Makefile
│   └── .env.example
│
├── docker-compose.yml              # Docker orchestration
├── README.md                       # Documentation
└── PROMPT.md                       # This file
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/bmi` | คำนวณ BMI และรับคำแนะนำท่าออกกำลังกาย |
| POST | `/api/users` | สร้างผู้ใช้ใหม่ |
| GET | `/api/users/:id` | ดูข้อมูลผู้ใช้ |
| PUT | `/api/users/:id` | อัพเดทข้อมูลผู้ใช้ |
| POST | `/api/workout-plan` | สร้างโปรแกรมออกกำลังกาย |
| GET | `/api/workout-plans` | ดูโปรแกรมทั้งหมด |
| GET | `/api/workout-plans/:id` | ดูโปรแกรมตาม ID |
| POST | `/api/nutrition-plan` | สร้างแผนอาหาร |
| GET | `/api/nutrition-plans` | ดูแผนอาหารทั้งหมด |
| GET | `/api/nutrition-plans/:id` | ดูแผนอาหารตาม ID |
| GET | `/api/reminders` | ดูรายการแจ้งเตือน |
| POST | `/api/reminders` | เพิ่มการแจ้งเตือน |
| PUT | `/api/reminders/:id` | อัพเดทการแจ้งเตือน |
| DELETE | `/api/reminders/:id` | ลบการแจ้งเตือน |

---

## 📝 Domain Models

### User
```go
type User struct {
    ID            uuid.UUID
    Name          string
    Email         string
    Age           int
    Gender        string    // male, female
    HeightCM      float64
    WeightKG      float64
    ActivityLevel string    // sedentary, light, moderate, active, very_active
    Goal          string    // lose_weight, maintain, gain_muscle
}
```

### BMI Request/Response
```go
type BMIRequest struct {
    HeightCM float64
    WeightKG float64
}

type BMIResponse struct {
    BMI             float64
    Category        string   // underweight, normal, overweight, obese
    Description     string
    Recommendations []ExerciseRecommendation
}
```

### Workout Plan
```go
type WorkoutPlan struct {
    ID          uuid.UUID
    UserID      uuid.UUID
    Name        string
    Goal        string
    Difficulty  string    // beginner, intermediate, advanced
    DaysPerWeek int
    Duration    int       // weeks
    Days        []WorkoutDay
}

type Exercise struct {
    Name        string
    Sets        int
    Reps        string
    RestSeconds int
    Notes       string
}
```

### Nutrition Plan
```go
type NutritionPlan struct {
    ID          uuid.UUID
    UserID      uuid.UUID
    Name        string
    Goal        string
    Calories    int
    Protein     int
    Carbs       int
    Fat         int
    MealsPerDay int
    Meals       []Meal
    Tips        []string
}
```

### Reminder
```go
type Reminder struct {
    ID      uuid.UUID
    UserID  uuid.UUID
    Title   string
    Message string
    Type    string    // workout, meal, water, supplement
    Time    string    // HH:MM format
    Days    []string  // ["monday", "tuesday", ...]
    Enabled bool
}
```

---

## 🚀 วิธีใช้งาน (How to Run)

### Quick Start with Docker
```bash
cd fitness-app
docker-compose up -d
```

### Manual Setup

**Backend:**
```bash
cd backend
cp .env.example .env
go mod download
go run ./cmd/api/main.go
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080

---

## 🎨 UI Features

1. **Dashboard** - แสดงภาพรวมสถิติและกิจกรรมประจำวัน
2. **BMI Calculator** - คำนวณ BMI พร้อมคำแนะนำท่าออกกำลังกาย
3. **Workout Plan** - สร้างโปรแกรมออกกำลังกายตามเป้าหมาย
4. **Nutrition Plan** - แผนอาหารพร้อมคำนวณ TDEE และ Macros
5. **Reminders** - ตั้งการแจ้งเตือนออกกำลังกายและมื้ออาหาร

---

## 📅 Created
- **Date**: 30 มกราคม 2569
- **AI Assistant**: GitHub Copilot (Claude Opus 4.5)
