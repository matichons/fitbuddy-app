package domain

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// WorkoutPlan represents a workout plan
type WorkoutPlan struct {
	ID          uuid.UUID      `json:"id" gorm:"type:uuid;primary_key"`
	UserID      uuid.UUID      `json:"user_id" gorm:"type:uuid;index"`
	Name        string         `json:"name" gorm:"not null"`
	Goal        string         `json:"goal"`
	Difficulty  string         `json:"difficulty"`
	DaysPerWeek int            `json:"days_per_week"`
	Duration    int            `json:"duration_weeks"`
	Days        []WorkoutDay   `json:"days" gorm:"foreignKey:PlanID"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `json:"-" gorm:"index"`
}

// BeforeCreate hook for UUID generation
func (w *WorkoutPlan) BeforeCreate(tx *gorm.DB) error {
	if w.ID == uuid.Nil {
		w.ID = uuid.New()
	}
	return nil
}

// WorkoutDay represents a single day in a workout plan
type WorkoutDay struct {
	ID        uuid.UUID  `json:"id" gorm:"type:uuid;primary_key"`
	PlanID    uuid.UUID  `json:"plan_id" gorm:"type:uuid;index"`
	DayNumber int        `json:"day_number"`
	Name      string     `json:"name"`
	Exercises []Exercise `json:"exercises" gorm:"foreignKey:DayID"`
}

// BeforeCreate hook for UUID generation
func (w *WorkoutDay) BeforeCreate(tx *gorm.DB) error {
	if w.ID == uuid.Nil {
		w.ID = uuid.New()
	}
	return nil
}

// Exercise represents a single exercise
type Exercise struct {
	ID          uuid.UUID `json:"id" gorm:"type:uuid;primary_key"`
	DayID       uuid.UUID `json:"day_id" gorm:"type:uuid;index"`
	Name        string    `json:"name"`
	Sets        int       `json:"sets"`
	Reps        string    `json:"reps"`
	RestSeconds int       `json:"rest_seconds"`
	Notes       string    `json:"notes,omitempty"`
}

// BeforeCreate hook for UUID generation
func (e *Exercise) BeforeCreate(tx *gorm.DB) error {
	if e.ID == uuid.Nil {
		e.ID = uuid.New()
	}
	return nil
}

// CreateWorkoutPlanRequest represents the request to create a workout plan
type CreateWorkoutPlanRequest struct {
	UserID      string `json:"user_id,omitempty"`
	Goal        string `json:"goal"`
	Difficulty  string `json:"difficulty"`
	DaysPerWeek int    `json:"days_per_week"`
	Duration    int    `json:"duration_weeks"`
}
