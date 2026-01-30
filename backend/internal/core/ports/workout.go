package ports

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
)

// WorkoutRepository defines the workout repository interface
type WorkoutRepository interface {
	CreatePlan(plan *domain.WorkoutPlan) error
	GetPlanByID(id uuid.UUID) (*domain.WorkoutPlan, error)
	GetPlansByUserID(userID uuid.UUID) ([]domain.WorkoutPlan, error)
	GetAllPlans() ([]domain.WorkoutPlan, error)
	UpdatePlan(plan *domain.WorkoutPlan) error
	DeletePlan(id uuid.UUID) error
}

// WorkoutService defines the workout service interface
type WorkoutService interface {
	CreatePlan(req *domain.CreateWorkoutPlanRequest) (*domain.WorkoutPlan, error)
	GetPlan(id uuid.UUID) (*domain.WorkoutPlan, error)
	GetPlansByUser(userID uuid.UUID) ([]domain.WorkoutPlan, error)
	GetAllPlans() ([]domain.WorkoutPlan, error)
	GeneratePlan(req *domain.CreateWorkoutPlanRequest) *domain.WorkoutPlan
}
