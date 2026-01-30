package repositories

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// ReminderRepository implements the reminder repository using GORM
type ReminderRepository struct {
	db *gorm.DB
}

// NewReminderRepository creates a new reminder repository
func NewReminderRepository(db *gorm.DB) *ReminderRepository {
	return &ReminderRepository{db: db}
}

// Create creates a new reminder
func (r *ReminderRepository) Create(reminder *domain.Reminder) error {
	return r.db.Create(reminder).Error
}

// GetByID retrieves a reminder by ID
func (r *ReminderRepository) GetByID(id uuid.UUID) (*domain.Reminder, error) {
	var reminder domain.Reminder
	if err := r.db.First(&reminder, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &reminder, nil
}

// GetByUserID retrieves all reminders for a user
func (r *ReminderRepository) GetByUserID(userID uuid.UUID) ([]domain.Reminder, error) {
	var reminders []domain.Reminder
	if err := r.db.Where("user_id = ?", userID).Find(&reminders).Error; err != nil {
		return nil, err
	}
	return reminders, nil
}

// GetAll retrieves all reminders
func (r *ReminderRepository) GetAll() ([]domain.Reminder, error) {
	var reminders []domain.Reminder
	if err := r.db.Find(&reminders).Error; err != nil {
		return nil, err
	}
	return reminders, nil
}

// Update updates an existing reminder
func (r *ReminderRepository) Update(reminder *domain.Reminder) error {
	return r.db.Save(reminder).Error
}

// Delete soft deletes a reminder
func (r *ReminderRepository) Delete(id uuid.UUID) error {
	return r.db.Delete(&domain.Reminder{}, "id = ?", id).Error
}
