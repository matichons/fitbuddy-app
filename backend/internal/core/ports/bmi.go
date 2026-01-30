package ports

import "fitness-backend/internal/core/domain"

// BMIService defines the BMI calculation service interface
type BMIService interface {
	Calculate(heightCM, weightKG float64) *domain.BMIResponse
}
