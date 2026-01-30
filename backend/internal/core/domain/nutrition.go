package domain

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// NutritionPlan represents a nutrition/meal plan
type NutritionPlan struct {
	ID          uuid.UUID      `json:"id" gorm:"type:uuid;primary_key"`
	UserID      uuid.UUID      `json:"user_id" gorm:"type:uuid;index"`
	Name        string         `json:"name" gorm:"not null"`
	Goal        string         `json:"goal"`
	Calories    int            `json:"calories"`
	Protein     int            `json:"protein_g"`
	Carbs       int            `json:"carbs_g"`
	Fat         int            `json:"fat_g"`
	MealsPerDay int            `json:"meals_per_day"`
	Meals       []Meal         `json:"meals" gorm:"foreignKey:PlanID"`
	Tips        []string       `json:"tips" gorm:"-"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

// BeforeCreate hook for UUID generation
func (n *NutritionPlan) BeforeCreate(tx *gorm.DB) error {
	if n.ID == uuid.Nil {
		n.ID = uuid.New()
	}
	return nil
}

// Meal represents a single meal
type Meal struct {
	ID       uuid.UUID `json:"id" gorm:"type:uuid;primary_key"`
	PlanID   uuid.UUID `json:"plan_id" gorm:"type:uuid;index"`
	Name     string    `json:"name"`
	Time     string    `json:"time"`
	Calories int       `json:"calories"`
	Foods    []Food    `json:"foods" gorm:"foreignKey:MealID"`
}

// BeforeCreate hook for UUID generation
func (m *Meal) BeforeCreate(tx *gorm.DB) error {
	if m.ID == uuid.Nil {
		m.ID = uuid.New()
	}
	return nil
}

// Food represents a food item in a meal
type Food struct {
	ID       uuid.UUID `json:"id" gorm:"type:uuid;primary_key"`
	MealID   uuid.UUID `json:"meal_id" gorm:"type:uuid;index"`
	Name     string    `json:"name"`
	Portion  string    `json:"portion"`
	Calories int       `json:"calories"`
	Protein  int       `json:"protein_g"`
	Carbs    int       `json:"carbs_g"`
	Fat      int       `json:"fat_g"`
}

// BeforeCreate hook for UUID generation
func (f *Food) BeforeCreate(tx *gorm.DB) error {
	if f.ID == uuid.Nil {
		f.ID = uuid.New()
	}
	return nil
}

// CreateNutritionPlanRequest represents the request to create a nutrition plan
type CreateNutritionPlanRequest struct {
	UserID      string  `json:"user_id,omitempty"`
	Goal        string  `json:"goal"`
	WeightKG    float64 `json:"weight_kg"`
	HeightCM    float64 `json:"height_cm"`
	Age         int     `json:"age"`
	Gender      string  `json:"gender"`
	Activity    string  `json:"activity_level"`
	MealsPerDay int     `json:"meals_per_day"`
}
