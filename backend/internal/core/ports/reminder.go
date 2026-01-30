package ports

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
)

// ReminderRepository defines the reminder repository interface
type ReminderRepository interface {
	Create(reminder *domain.Reminder) error
	GetByID(id uuid.UUID) (*domain.Reminder, error)
	GetByUserID(userID uuid.UUID) ([]domain.Reminder, error)
	GetAll() ([]domain.Reminder, error)
	Update(reminder *domain.Reminder) error
	Delete(id uuid.UUID) error
}

// ReminderService defines the reminder service interface
type ReminderService interface {
	CreateReminder(req *domain.CreateReminderRequest) (*domain.Reminder, error)
	GetReminder(id uuid.UUID) (*domain.Reminder, error)
	GetRemindersByUser(userID uuid.UUID) ([]domain.Reminder, error)
	GetAllReminders() ([]domain.Reminder, error)
	UpdateReminder(id uuid.UUID, req *domain.UpdateReminderRequest) (*domain.Reminder, error)
	DeleteReminder(id uuid.UUID) error
}
