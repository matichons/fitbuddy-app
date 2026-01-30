package domain

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// Reminder represents a workout/meal reminder
type Reminder struct {
	ID        uuid.UUID      `json:"id" gorm:"type:uuid;primary_key"`
	UserID    uuid.UUID      `json:"user_id" gorm:"type:uuid;index"`
	Title     string         `json:"title" gorm:"not null"`
	Message   string         `json:"message"`
	Type      string         `json:"type"`
	Time      string         `json:"time"`
	Days      []string       `json:"days" gorm:"-"`
	DaysJSON  string         `json:"-" gorm:"column:days"`
	Enabled   bool           `json:"enabled" gorm:"default:true"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `json:"-" gorm:"index"`
}

// BeforeCreate hook for UUID generation
func (r *Reminder) BeforeCreate(tx *gorm.DB) error {
	if r.ID == uuid.Nil {
		r.ID = uuid.New()
	}
	return nil
}

// CreateReminderRequest represents the request to create a reminder
type CreateReminderRequest struct {
	UserID  string   `json:"user_id,omitempty"`
	Title   string   `json:"title"`
	Message string   `json:"message"`
	Type    string   `json:"type"`
	Time    string   `json:"time"`
	Days    []string `json:"days"`
	Enabled bool     `json:"enabled"`
}

// UpdateReminderRequest represents the request to update a reminder
type UpdateReminderRequest struct {
	Title   *string   `json:"title,omitempty"`
	Message *string   `json:"message,omitempty"`
	Type    *string   `json:"type,omitempty"`
	Time    *string   `json:"time,omitempty"`
	Days    *[]string `json:"days,omitempty"`
	Enabled *bool     `json:"enabled,omitempty"`
}

// Reminder types
const (
	ReminderTypeWorkout    = "workout"
	ReminderTypeMeal       = "meal"
	ReminderTypeWater      = "water"
	ReminderTypeSupplement = "supplement"
)
