# FitBuddy - ระบบผู้ช่วยออกกำลังกายส่วนตัว 🏋️

ระบบ Web Application สำหรับเป็นผู้ช่วยส่วนตัวในการออกกำลังกาย พัฒนาด้วย React + TypeScript (Frontend) และ Go + Fiber (Backend) ตาม Hexagonal Architecture

## ✨ Features

- **📊 คำนวณ BMI** - คำนวณค่าดัชนีมวลกายและรับคำแนะนำท่าออกกำลังกายตามผลลัพธ์
- **🏃 โปรแกรมออกกำลังกาย** - สร้างโปรแกรมออกกำลังกายส่วนบุคคลพร้อมเวลาพัก
- **🍎 แผนอาหาร** - วางแผนโภชนาการที่เหมาะสมกับเป้าหมาย
- **⏰ แจ้งเตือน** - ตั้งเวลาแจ้งเตือนเพื่อไม่พลาดการออกกำลังกาย

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Lucide Icons

### Backend (Hexagonal Architecture)
- **Language**: Go 1.21+
- **Framework**: Fiber (Fast HTTP framework, similar to Express/FastAPI)
- **ORM**: GORM
- **Database**: PostgreSQL

## 📁 Project Structure (Hexagonal Architecture)

```
fitness-app/
├── frontend/                    # React Frontend
│   ├── src/
│   │   ├── api/                # API calls
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   └── types/              # TypeScript types
│   └── ...
├── backend/                     # Go Backend (Hexagonal)
│   ├── cmd/
│   │   └── api/
│   │       └── main.go         # Application entry point
│   ├── internal/
│   │   ├── core/               # Core business logic
│   │   │   ├── domain/         # Domain entities/models
│   │   │   ├── ports/          # Interfaces (ports)
│   │   │   └── services/       # Business logic services
│   │   └── adapters/           # Adapters (implementations)
│   │       ├── handlers/       # HTTP handlers (primary adapters)
│   │       └── repositories/   # Database repositories (secondary adapters)
│   ├── pkg/
│   │   └── config/             # Configuration (DB, etc.)
│   ├── go.mod
│   ├── Dockerfile
│   └── Makefile
├── docker-compose.yml
└── README.md
```

## 🏛️ Hexagonal Architecture

```
                    ┌─────────────────────────────────────────┐
                    │              Primary Adapters            │
                    │         (HTTP Handlers / Fiber)          │
                    └─────────────────┬───────────────────────┘
                                      │
                                      ▼
                    ┌─────────────────────────────────────────┐
                    │                 Ports                    │
                    │            (Interfaces)                  │
                    └─────────────────┬───────────────────────┘
                                      │
                                      ▼
                    ┌─────────────────────────────────────────┐
                    │                 Core                     │
                    │     (Domain Models + Services)           │
                    └─────────────────┬───────────────────────┘
                                      │
                                      ▼
                    ┌─────────────────────────────────────────┐
                    │                 Ports                    │
                    │            (Interfaces)                  │
                    └─────────────────┬───────────────────────┘
                                      │
                                      ▼
                    ┌─────────────────────────────────────────┐
                    │           Secondary Adapters             │
                    │      (Repositories / GORM / PostgreSQL)  │
                    └─────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Go 1.21+
- Node.js >= 18
- PostgreSQL 15+
- Docker & Docker Compose (optional)

### Quick Start with Docker

```bash
cd fitness-app
docker-compose up -d
```

เข้าใช้งานได้ที่:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080

### Manual Setup

#### 1. Setup PostgreSQL

```bash
# Create database
createdb fitness_db

# Or using Docker
docker run -d --name fitness-postgres \
  -e POSTGRES_USER=fitness \
  -e POSTGRES_PASSWORD=fitness123 \
  -e POSTGRES_DB=fitness_db \
  -p 5432:5432 \
  postgres:15-alpine
```

#### 2. Setup Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Download dependencies
go mod download

# Run the server
go run cmd/api/main.go
```

Backend จะทำงานที่ `http://localhost:8080`

#### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run dev server
npm run dev
```

Frontend จะทำงานที่ `http://localhost:3000`

## 📖 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/bmi` | คำนวณ BMI |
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

## 🔧 Configuration

### Environment Variables

```env
# Server
PORT=8080

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=fitness
DB_PASSWORD=fitness123
DB_NAME=fitness_db
```

## 🧪 Testing

```bash
cd backend
go test -v ./...
```

## 📝 License

MIT License

## 👨‍💻 Author

FitBuddy Team
