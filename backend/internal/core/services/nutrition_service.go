package services

import (
	"math"

	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/google/uuid"
)

// NutritionService implements the nutrition service
type NutritionService struct {
	repo ports.NutritionRepository
}

// NewNutritionService creates a new nutrition service
func NewNutritionService(repo ports.NutritionRepository) *NutritionService {
	return &NutritionService{repo: repo}
}

// CreatePlan creates a new nutrition plan
func (s *NutritionService) CreatePlan(req *domain.CreateNutritionPlanRequest) (*domain.NutritionPlan, error) {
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

// GetPlan retrieves a nutrition plan by ID
func (s *NutritionService) GetPlan(id uuid.UUID) (*domain.NutritionPlan, error) {
	return s.repo.GetPlanByID(id)
}

// GetPlansByUser retrieves all nutrition plans for a user
func (s *NutritionService) GetPlansByUser(userID uuid.UUID) ([]domain.NutritionPlan, error) {
	return s.repo.GetPlansByUserID(userID)
}

// GetAllPlans retrieves all nutrition plans
func (s *NutritionService) GetAllPlans() ([]domain.NutritionPlan, error) {
	return s.repo.GetAllPlans()
}

// GeneratePlan generates a nutrition plan based on request
func (s *NutritionService) GeneratePlan(req *domain.CreateNutritionPlanRequest) *domain.NutritionPlan {
	// Calculate BMR using Mifflin-St Jeor Equation
	bmr := s.calculateBMR(req.WeightKG, req.HeightCM, req.Age, req.Gender)

	// Apply activity multiplier
	tdee := bmr * s.getActivityMultiplier(req.Activity)

	// Adjust based on goal
	calories := s.adjustCaloriesForGoal(tdee, req.Goal)

	// Calculate macros
	protein, carbs, fat := s.calculateMacros(calories, req.WeightKG, req.Goal)

	plan := &domain.NutritionPlan{
		Name:        s.getPlanName(req.Goal),
		Goal:        req.Goal,
		Calories:    calories,
		Protein:     protein,
		Carbs:       carbs,
		Fat:         fat,
		MealsPerDay: req.MealsPerDay,
		Meals:       s.generateMeals(calories, req.MealsPerDay),
		Tips:        s.getTips(req.Goal),
	}

	return plan
}

func (s *NutritionService) calculateBMR(weight, height float64, age int, gender string) float64 {
	if gender == "female" {
		return (10 * weight) + (6.25 * height) - (5 * float64(age)) - 161
	}
	return (10 * weight) + (6.25 * height) - (5 * float64(age)) + 5
}

func (s *NutritionService) getActivityMultiplier(activity string) float64 {
	switch activity {
	case domain.ActivitySedentary:
		return 1.2
	case domain.ActivityLight:
		return 1.375
	case domain.ActivityModerate:
		return 1.55
	case domain.ActivityActive:
		return 1.725
	case domain.ActivityVeryActive:
		return 1.9
	default:
		return 1.55
	}
}

func (s *NutritionService) adjustCaloriesForGoal(tdee float64, goal string) int {
	switch goal {
	case domain.GoalLoseWeight:
		return int(tdee * 0.8) // 20% deficit
	case domain.GoalGainMuscle:
		return int(tdee * 1.1) // 10% surplus
	default:
		return int(tdee)
	}
}

func (s *NutritionService) calculateMacros(calories int, weight float64, goal string) (protein, carbs, fat int) {
	switch goal {
	case domain.GoalLoseWeight:
		protein = int(weight * 2.2) // 2.2g per kg
		fat = int(float64(calories) * 0.25 / 9)
		carbs = (calories - (protein * 4) - (fat * 9)) / 4
	case domain.GoalGainMuscle:
		protein = int(weight * 2.0) // 2g per kg
		fat = int(float64(calories) * 0.25 / 9)
		carbs = (calories - (protein * 4) - (fat * 9)) / 4
	default:
		protein = int(weight * 1.6) // 1.6g per kg
		fat = int(float64(calories) * 0.30 / 9)
		carbs = (calories - (protein * 4) - (fat * 9)) / 4
	}
	return
}

func (s *NutritionService) getPlanName(goal string) string {
	switch goal {
	case domain.GoalLoseWeight:
		return "แผนอาหารลดน้ำหนัก"
	case domain.GoalGainMuscle:
		return "แผนอาหารเพิ่มกล้ามเนื้อ"
	default:
		return "แผนอาหารรักษาสุขภาพ"
	}
}

func (s *NutritionService) generateMeals(totalCalories, mealsPerDay int) []domain.Meal {
	var meals []domain.Meal

	mealDistribution := map[int][]float64{
		3: {0.35, 0.40, 0.25},             // breakfast 35%, lunch 40%, dinner 25%
		4: {0.25, 0.30, 0.25, 0.20},       // + snack
		5: {0.20, 0.10, 0.30, 0.10, 0.30}, // + 2 snacks
	}

	distribution := mealDistribution[mealsPerDay]
	if distribution == nil {
		distribution = mealDistribution[3]
		mealsPerDay = 3
	}

	mealNames := []struct {
		name string
		time string
	}{
		{"อาหารเช้า", "07:00"},
		{"อาหารว่างเช้า", "10:00"},
		{"อาหารกลางวัน", "12:00"},
		{"อาหารว่างบ่าย", "15:00"},
		{"อาหารเย็น", "18:00"},
	}

	mealIndex := 0
	for i := 0; i < mealsPerDay; i++ {
		if mealsPerDay == 3 {
			if i == 0 {
				mealIndex = 0
			} else if i == 1 {
				mealIndex = 2
			} else {
				mealIndex = 4
			}
		} else if mealsPerDay == 4 {
			if i == 0 {
				mealIndex = 0
			} else if i == 1 {
				mealIndex = 2
			} else if i == 2 {
				mealIndex = 3
			} else {
				mealIndex = 4
			}
		} else {
			mealIndex = i
		}

		mealCalories := int(math.Round(float64(totalCalories) * distribution[i]))
		meal := domain.Meal{
			Name:     mealNames[mealIndex].name,
			Time:     mealNames[mealIndex].time,
			Calories: mealCalories,
			Foods:    s.generateFoods(mealNames[mealIndex].name, mealCalories),
		}
		meals = append(meals, meal)
	}

	return meals
}

func (s *NutritionService) generateFoods(mealName string, calories int) []domain.Food {
	foodsByMeal := map[string][]domain.Food{
		"อาหารเช้า": {
			{Name: "ไข่ต้ม/ไข่ดาว", Portion: "2 ฟอง", Calories: 140, Protein: 12, Carbs: 1, Fat: 10},
			{Name: "ขนมปังโฮลวีท", Portion: "2 แผ่น", Calories: 160, Protein: 6, Carbs: 28, Fat: 2},
			{Name: "นมไขมันต่ำ", Portion: "1 แก้ว", Calories: 100, Protein: 8, Carbs: 12, Fat: 2},
			{Name: "กล้วย", Portion: "1 ลูก", Calories: 90, Protein: 1, Carbs: 23, Fat: 0},
		},
		"อาหารกลางวัน": {
			{Name: "ข้าวกล้อง", Portion: "1 ถ้วย", Calories: 220, Protein: 5, Carbs: 45, Fat: 2},
			{Name: "อกไก่ย่าง", Portion: "150 กรัม", Calories: 165, Protein: 31, Carbs: 0, Fat: 4},
			{Name: "ผักต้มรวม", Portion: "1 ถ้วย", Calories: 50, Protein: 2, Carbs: 10, Fat: 0},
			{Name: "สลัดผัก", Portion: "1 ถ้วย", Calories: 30, Protein: 1, Carbs: 6, Fat: 0},
		},
		"อาหารเย็น": {
			{Name: "ปลาแซลมอนย่าง", Portion: "150 กรัม", Calories: 280, Protein: 30, Carbs: 0, Fat: 17},
			{Name: "มันฝรั่งอบ", Portion: "1 ลูก", Calories: 160, Protein: 4, Carbs: 37, Fat: 0},
			{Name: "บรอกโคลีนึ่ง", Portion: "1 ถ้วย", Calories: 55, Protein: 4, Carbs: 11, Fat: 0},
		},
		"อาหารว่างเช้า": {
			{Name: "โยเกิร์ตกรีก", Portion: "150 กรัม", Calories: 100, Protein: 15, Carbs: 6, Fat: 0},
			{Name: "อัลมอนด์", Portion: "10 เม็ด", Calories: 70, Protein: 3, Carbs: 2, Fat: 6},
		},
		"อาหารว่างบ่าย": {
			{Name: "แอปเปิ้ล", Portion: "1 ลูก", Calories: 95, Protein: 0, Carbs: 25, Fat: 0},
			{Name: "เนยถั่ว", Portion: "1 ช้อนโต๊ะ", Calories: 95, Protein: 4, Carbs: 3, Fat: 8},
		},
	}

	if foods, ok := foodsByMeal[mealName]; ok {
		return foods
	}
	return foodsByMeal["อาหารว่างเช้า"]
}

func (s *NutritionService) getTips(goal string) []string {
	baseTips := []string{
		"ดื่มน้ำอย่างน้อย 8 แก้วต่อวัน",
		"กินอาหารให้ตรงเวลาทุกมื้อ",
		"หลีกเลี่ยงอาหารแปรรูปและน้ำตาล",
	}

	switch goal {
	case domain.GoalLoseWeight:
		return append(baseTips,
			"กินโปรตีนทุกมื้อเพื่อรักษามวลกล้ามเนื้อ",
			"หลีกเลี่ยงการกินหลัง 20:00 น.",
			"เลือกผักเขียวเป็นส่วนประกอบหลัก",
		)
	case domain.GoalGainMuscle:
		return append(baseTips,
			"กินโปรตีน 20-30g ภายใน 30 นาทีหลังออกกำลังกาย",
			"แบ่งมื้ออาหารเป็น 5-6 มื้อต่อวัน",
			"อย่าข้ามมื้อเช้า",
		)
	default:
		return append(baseTips,
			"รักษาสมดุลระหว่างโปรตีน คาร์บ และไขมัน",
			"เลือกไขมันดีจากปลา ถั่ว และน้ำมันมะกอก",
		)
	}
}
