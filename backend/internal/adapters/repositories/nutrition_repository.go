package repositories

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// NutritionRepository implements the nutrition repository using GORM
type NutritionRepository struct {
	db *gorm.DB
}

// NewNutritionRepository creates a new nutrition repository
func NewNutritionRepository(db *gorm.DB) *NutritionRepository {
	return &NutritionRepository{db: db}
}

// CreatePlan creates a new nutrition plan
func (r *NutritionRepository) CreatePlan(plan *domain.NutritionPlan) error {
	return r.db.Create(plan).Error
}

// GetPlanByID retrieves a nutrition plan by ID with all related data
func (r *NutritionRepository) GetPlanByID(id uuid.UUID) (*domain.NutritionPlan, error) {
	var plan domain.NutritionPlan
	if err := r.db.Preload("Meals.Foods").First(&plan, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &plan, nil
}

// GetPlansByUserID retrieves all nutrition plans for a user
func (r *NutritionRepository) GetPlansByUserID(userID uuid.UUID) ([]domain.NutritionPlan, error) {
	var plans []domain.NutritionPlan
	if err := r.db.Preload("Meals.Foods").Where("user_id = ?", userID).Find(&plans).Error; err != nil {
		return nil, err
	}
	return plans, nil
}

// GetAllPlans retrieves all nutrition plans
func (r *NutritionRepository) GetAllPlans() ([]domain.NutritionPlan, error) {
	var plans []domain.NutritionPlan
	if err := r.db.Preload("Meals.Foods").Find(&plans).Error; err != nil {
		return nil, err
	}
	return plans, nil
}

// UpdatePlan updates an existing nutrition plan
func (r *NutritionRepository) UpdatePlan(plan *domain.NutritionPlan) error {
	return r.db.Save(plan).Error
}

// DeletePlan soft deletes a nutrition plan
func (r *NutritionRepository) DeletePlan(id uuid.UUID) error {
	return r.db.Delete(&domain.NutritionPlan{}, "id = ?", id).Error
}
