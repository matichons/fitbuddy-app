package ports

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
)

// NutritionRepository defines the nutrition repository interface
type NutritionRepository interface {
	CreatePlan(plan *domain.NutritionPlan) error
	GetPlanByID(id uuid.UUID) (*domain.NutritionPlan, error)
	GetPlansByUserID(userID uuid.UUID) ([]domain.NutritionPlan, error)
	GetAllPlans() ([]domain.NutritionPlan, error)
	UpdatePlan(plan *domain.NutritionPlan) error
	DeletePlan(id uuid.UUID) error
}

// NutritionService defines the nutrition service interface
type NutritionService interface {
	CreatePlan(req *domain.CreateNutritionPlanRequest) (*domain.NutritionPlan, error)
	GetPlan(id uuid.UUID) (*domain.NutritionPlan, error)
	GetPlansByUser(userID uuid.UUID) ([]domain.NutritionPlan, error)
	GetAllPlans() ([]domain.NutritionPlan, error)
	GeneratePlan(req *domain.CreateNutritionPlanRequest) *domain.NutritionPlan
}
