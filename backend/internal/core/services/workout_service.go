package services

import (
	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/google/uuid"
)

// WorkoutService implements the workout service
type WorkoutService struct {
	repo ports.WorkoutRepository
}

// NewWorkoutService creates a new workout service
func NewWorkoutService(repo ports.WorkoutRepository) *WorkoutService {
	return &WorkoutService{repo: repo}
}

// CreatePlan creates a new workout plan
func (s *WorkoutService) CreatePlan(req *domain.CreateWorkoutPlanRequest) (*domain.WorkoutPlan, error) {
	plan := s.GeneratePlan(req)

	if req.UserID != "" {
		userID, _ := uuid.Parse(req.UserID)
		plan.UserID = userID
	}

	if s.repo != nil {
		if err := s.repo.CreatePlan(plan); err != nil {
			return nil, err
		}
	}

	return plan, nil
}

// GetPlan retrieves a workout plan by ID
func (s *WorkoutService) GetPlan(id uuid.UUID) (*domain.WorkoutPlan, error) {
	return s.repo.GetPlanByID(id)
}

// GetPlansByUser retrieves all workout plans for a user
func (s *WorkoutService) GetPlansByUser(userID uuid.UUID) ([]domain.WorkoutPlan, error) {
	return s.repo.GetPlansByUserID(userID)
}

// GetAllPlans retrieves all workout plans
func (s *WorkoutService) GetAllPlans() ([]domain.WorkoutPlan, error) {
	return s.repo.GetAllPlans()
}

// GeneratePlan generates a workout plan based on request
func (s *WorkoutService) GeneratePlan(req *domain.CreateWorkoutPlanRequest) *domain.WorkoutPlan {
	plan := &domain.WorkoutPlan{
		Name:        s.getPlanName(req.Goal),
		Goal:        req.Goal,
		Difficulty:  req.Difficulty,
		DaysPerWeek: req.DaysPerWeek,
		Duration:    req.Duration,
		Days:        s.generateWorkoutDays(req),
	}

	return plan
}

func (s *WorkoutService) getPlanName(goal string) string {
	switch goal {
	case domain.GoalLoseWeight:
		return "โปรแกรมลดน้ำหนัก"
	case domain.GoalGainMuscle:
		return "โปรแกรมเพิ่มกล้ามเนื้อ"
	default:
		return "โปรแกรมรักษาสุขภาพ"
	}
}

func (s *WorkoutService) generateWorkoutDays(req *domain.CreateWorkoutPlanRequest) []domain.WorkoutDay {
	var days []domain.WorkoutDay

	dayNames := []string{"วันที่ 1 - Upper Body", "วันที่ 2 - Lower Body", "วันที่ 3 - Core & Cardio",
		"วันที่ 4 - Full Body", "วันที่ 5 - HIIT", "วันที่ 6 - Active Recovery", "วันที่ 7 - Rest"}

	for i := 0; i < req.DaysPerWeek && i < len(dayNames); i++ {
		day := domain.WorkoutDay{
			DayNumber: i + 1,
			Name:      dayNames[i],
			Exercises: s.generateExercises(i, req.Difficulty, req.Goal),
		}
		days = append(days, day)
	}

	return days
}

func (s *WorkoutService) generateExercises(dayIndex int, difficulty, goal string) []domain.Exercise {
	// Set rest time based on goal
	restTime := 60
	if goal == domain.GoalLoseWeight {
		restTime = 30
	} else if goal == domain.GoalGainMuscle {
		restTime = 90
	}

	// Adjust sets/reps based on difficulty
	sets := 3
	if difficulty == domain.DifficultyAdvanced {
		sets = 4
	} else if difficulty == domain.DifficultyBeginner {
		sets = 2
	}

	exercisesByDay := [][]domain.Exercise{
		// Day 1 - Upper Body
		{
			{Name: "Push-ups", Sets: sets, Reps: "10-15", RestSeconds: restTime, Notes: "วางมือกว้างกว่าไหล่เล็กน้อย"},
			{Name: "Dumbbell Rows", Sets: sets, Reps: "12", RestSeconds: restTime, Notes: "รักษาหลังตรง"},
			{Name: "Shoulder Press", Sets: sets, Reps: "10-12", RestSeconds: restTime, Notes: "ไม่ล็อคข้อศอก"},
			{Name: "Bicep Curls", Sets: sets, Reps: "12-15", RestSeconds: restTime, Notes: "ควบคุมการเคลื่อนไหว"},
			{Name: "Tricep Dips", Sets: sets, Reps: "10-12", RestSeconds: restTime, Notes: "ใช้เก้าอี้หรือม้านั่ง"},
		},
		// Day 2 - Lower Body
		{
			{Name: "Squats", Sets: sets, Reps: "15", RestSeconds: restTime, Notes: "ลงลึกจนต้นขาขนานกับพื้น"},
			{Name: "Lunges", Sets: sets, Reps: "12 ต่อข้าง", RestSeconds: restTime, Notes: "ก้าวให้กว้าง"},
			{Name: "Deadlifts", Sets: sets, Reps: "10-12", RestSeconds: restTime, Notes: "รักษาหลังตรงตลอด"},
			{Name: "Calf Raises", Sets: sets, Reps: "15-20", RestSeconds: restTime, Notes: "ยืนบนขั้นบันได"},
			{Name: "Glute Bridges", Sets: sets, Reps: "15", RestSeconds: restTime, Notes: "บีบก้นที่จุดสูงสุด"},
		},
		// Day 3 - Core & Cardio
		{
			{Name: "Plank", Sets: sets, Reps: "30-60 วินาที", RestSeconds: restTime, Notes: "รักษาลำตัวตรง"},
			{Name: "Mountain Climbers", Sets: sets, Reps: "20 ต่อข้าง", RestSeconds: restTime, Notes: "เคลื่อนไหวเร็ว"},
			{Name: "Bicycle Crunches", Sets: sets, Reps: "20 ต่อข้าง", RestSeconds: restTime, Notes: "หมุนลำตัวให้สุด"},
			{Name: "Burpees", Sets: sets, Reps: "10", RestSeconds: restTime, Notes: "ทำเต็มรูปแบบ"},
			{Name: "Jumping Jacks", Sets: sets, Reps: "30", RestSeconds: restTime, Notes: "ควบคุมจังหวะ"},
		},
		// Day 4 - Full Body
		{
			{Name: "Thrusters", Sets: sets, Reps: "12", RestSeconds: restTime, Notes: "Squat + Press"},
			{Name: "Renegade Rows", Sets: sets, Reps: "10 ต่อข้าง", RestSeconds: restTime, Notes: "รักษาสะโพกนิ่ง"},
			{Name: "Box Jumps", Sets: sets, Reps: "10", RestSeconds: restTime, Notes: "ลงเบาๆ"},
			{Name: "Pull-ups", Sets: sets, Reps: "8-10", RestSeconds: restTime, Notes: "ใช้ยางช่วยได้"},
			{Name: "Kettlebell Swings", Sets: sets, Reps: "15", RestSeconds: restTime, Notes: "ขับจากสะโพก"},
		},
		// Day 5 - HIIT
		{
			{Name: "Sprint Intervals", Sets: 1, Reps: "30 วินาที x 8", RestSeconds: 30, Notes: "วิ่งเร็ว/เดินสลับ"},
			{Name: "Jump Squats", Sets: sets, Reps: "15", RestSeconds: 30, Notes: "กระโดดให้สูง"},
			{Name: "High Knees", Sets: sets, Reps: "30 วินาที", RestSeconds: 30, Notes: "ยกเข่าให้สูง"},
			{Name: "Skaters", Sets: sets, Reps: "20 ต่อข้าง", RestSeconds: 30, Notes: "กระโดดข้าง"},
			{Name: "Battle Ropes", Sets: sets, Reps: "30 วินาที", RestSeconds: 30, Notes: "แกว่งสลับแขน"},
		},
	}

	if dayIndex < len(exercisesByDay) {
		return exercisesByDay[dayIndex]
	}

	return exercisesByDay[0]
}
