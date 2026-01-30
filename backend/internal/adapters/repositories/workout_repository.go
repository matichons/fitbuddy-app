package repositories

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// WorkoutRepository implements the workout repository using GORM
type WorkoutRepository struct {
	db *gorm.DB
}

// NewWorkoutRepository creates a new workout repository
func NewWorkoutRepository(db *gorm.DB) *WorkoutRepository {
	return &WorkoutRepository{db: db}
}

// CreatePlan creates a new workout plan
func (r *WorkoutRepository) CreatePlan(plan *domain.WorkoutPlan) error {
	return r.db.Create(plan).Error
}

// GetPlanByID retrieves a workout plan by ID with all related data
func (r *WorkoutRepository) GetPlanByID(id uuid.UUID) (*domain.WorkoutPlan, error) {
	var plan domain.WorkoutPlan
	if err := r.db.Preload("Days.Exercises").First(&plan, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &plan, nil
}

// GetPlansByUserID retrieves all workout plans for a user
func (r *WorkoutRepository) GetPlansByUserID(userID uuid.UUID) ([]domain.WorkoutPlan, error) {
	var plans []domain.WorkoutPlan
	if err := r.db.Preload("Days.Exercises").Where("user_id = ?", userID).Find(&plans).Error; err != nil {
		return nil, err
	}
	return plans, nil
}

// GetAllPlans retrieves all workout plans
func (r *WorkoutRepository) GetAllPlans() ([]domain.WorkoutPlan, error) {
	var plans []domain.WorkoutPlan
	if err := r.db.Preload("Days.Exercises").Find(&plans).Error; err != nil {
		return nil, err
	}
	return plans, nil
}

// UpdatePlan updates an existing workout plan
func (r *WorkoutRepository) UpdatePlan(plan *domain.WorkoutPlan) error {
	return r.db.Save(plan).Error
}

// DeletePlan soft deletes a workout plan
func (r *WorkoutRepository) DeletePlan(id uuid.UUID) error {
	return r.db.Delete(&domain.WorkoutPlan{}, "id = ?", id).Error
}
