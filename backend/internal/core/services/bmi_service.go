package services

import (
	"fitness-backend/internal/core/domain"
)

// BMIService implements the BMI calculation service
type BMIService struct{}

// NewBMIService creates a new BMI service
func NewBMIService() *BMIService {
	return &BMIService{}
}

// Calculate calculates BMI and returns recommendations
func (s *BMIService) Calculate(heightCM, weightKG float64) *domain.BMIResponse {
	heightM := heightCM / 100
	bmi := weightKG / (heightM * heightM)

	var category, description string
	var recommendations []domain.ExerciseRecommendation

	switch {
	case bmi < 18.5:
		category = domain.BMICategoryUnderweight
		description = "น้ำหนักต่ำกว่าเกณฑ์ ควรเพิ่มน้ำหนักอย่างเหมาะสม"
		recommendations = s.getUnderweightRecommendations()
	case bmi < 25:
		category = domain.BMICategoryNormal
		description = "น้ำหนักอยู่ในเกณฑ์ปกติ รักษาสุขภาพให้ดีต่อไป"
		recommendations = s.getNormalRecommendations()
	case bmi < 30:
		category = domain.BMICategoryOverweight
		description = "น้ำหนักเกินเกณฑ์เล็กน้อย ควรควบคุมอาหารและออกกำลังกาย"
		recommendations = s.getOverweightRecommendations()
	default:
		category = domain.BMICategoryObese
		description = "น้ำหนักเกินเกณฑ์มาก ควรปรึกษาแพทย์และเริ่มออกกำลังกายเบาๆ"
		recommendations = s.getObeseRecommendations()
	}

	return &domain.BMIResponse{
		BMI:             bmi,
		Category:        category,
		Description:     description,
		Recommendations: recommendations,
	}
}

func (s *BMIService) getUnderweightRecommendations() []domain.ExerciseRecommendation {
	return []domain.ExerciseRecommendation{
		{
			Name:        "Weight Training",
			Description: "ฝึกยกน้ำหนักเพื่อเพิ่มมวลกล้ามเนื้อ",
			Duration:    "30-45 นาที",
			Intensity:   "ปานกลาง",
		},
		{
			Name:        "Bodyweight Exercises",
			Description: "ท่าออกกำลังกายด้วยน้ำหนักตัว เช่น Push-ups, Squats",
			Duration:    "20-30 นาที",
			Intensity:   "เบา-ปานกลาง",
		},
		{
			Name:        "Yoga",
			Description: "โยคะเพื่อเพิ่มความยืดหยุ่นและสร้างกล้ามเนื้อ",
			Duration:    "30-45 นาที",
			Intensity:   "เบา",
		},
	}
}

func (s *BMIService) getNormalRecommendations() []domain.ExerciseRecommendation {
	return []domain.ExerciseRecommendation{
		{
			Name:        "Cardio Mix",
			Description: "ออกกำลังกายแบบคาร์ดิโอผสมผสาน วิ่ง ว่ายน้ำ ปั่นจักรยาน",
			Duration:    "30-45 นาที",
			Intensity:   "ปานกลาง-หนัก",
		},
		{
			Name:        "Strength Training",
			Description: "ฝึกความแข็งแรงด้วยเวทเทรนนิ่ง",
			Duration:    "45-60 นาที",
			Intensity:   "ปานกลาง-หนัก",
		},
		{
			Name:        "HIIT",
			Description: "High-Intensity Interval Training เพื่อเพิ่มความฟิต",
			Duration:    "20-30 นาที",
			Intensity:   "หนัก",
		},
	}
}

func (s *BMIService) getOverweightRecommendations() []domain.ExerciseRecommendation {
	return []domain.ExerciseRecommendation{
		{
			Name:        "Walking",
			Description: "เดินเร็วเพื่อเผาผลาญไขมัน",
			Duration:    "30-45 นาที",
			Intensity:   "เบา-ปานกลาง",
		},
		{
			Name:        "Swimming",
			Description: "ว่ายน้ำเป็นการออกกำลังกายที่ไม่กระทบข้อต่อ",
			Duration:    "30-45 นาที",
			Intensity:   "ปานกลาง",
		},
		{
			Name:        "Cycling",
			Description: "ปั่นจักรยานเพื่อเผาผลาญแคลอรี่",
			Duration:    "30-45 นาที",
			Intensity:   "ปานกลาง",
		},
		{
			Name:        "Light Strength Training",
			Description: "ฝึกกล้ามเนื้อแบบเบาเพื่อเพิ่มการเผาผลาญ",
			Duration:    "20-30 นาที",
			Intensity:   "เบา",
		},
	}
}

func (s *BMIService) getObeseRecommendations() []domain.ExerciseRecommendation {
	return []domain.ExerciseRecommendation{
		{
			Name:        "Water Aerobics",
			Description: "แอโรบิกในน้ำ ลดแรงกระแทกต่อข้อต่อ",
			Duration:    "20-30 นาที",
			Intensity:   "เบา",
		},
		{
			Name:        "Chair Exercises",
			Description: "ท่าออกกำลังกายบนเก้าอี้สำหรับผู้เริ่มต้น",
			Duration:    "15-20 นาที",
			Intensity:   "เบามาก",
		},
		{
			Name:        "Gentle Walking",
			Description: "เดินช้าๆ เพื่อเริ่มต้นสร้างนิสัยการออกกำลังกาย",
			Duration:    "15-20 นาที",
			Intensity:   "เบามาก",
		},
	}
}
