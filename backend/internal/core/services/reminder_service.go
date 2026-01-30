package services

import (
	"encoding/json"
	"errors"

	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/google/uuid"
)

// ReminderService implements the reminder service
type ReminderService struct {
	repo ports.ReminderRepository
}

// NewReminderService creates a new reminder service
func NewReminderService(repo ports.ReminderRepository) *ReminderService {
	return &ReminderService{repo: repo}
}

// CreateReminder creates a new reminder
func (s *ReminderService) CreateReminder(req *domain.CreateReminderRequest) (*domain.Reminder, error) {
	if req.Title == "" || req.Time == "" {
		return nil, errors.New("title and time are required")
	}

	daysJSON, _ := json.Marshal(req.Days)

	reminder := &domain.Reminder{
		Title:    req.Title,
		Message:  req.Message,
		Type:     req.Type,
		Time:     req.Time,
		Days:     req.Days,
		DaysJSON: string(daysJSON),
		Enabled:  req.Enabled,
	}

	if req.UserID != "" {
		userID, _ := uuid.Parse(req.UserID)
		reminder.UserID = userID
	}

	if s.repo != nil {
		if err := s.repo.Create(reminder); err != nil {
			return nil, err
		}
	}

	return reminder, nil
}

// GetReminder retrieves a reminder by ID
func (s *ReminderService) GetReminder(id uuid.UUID) (*domain.Reminder, error) {
	reminder, err := s.repo.GetByID(id)
	if err != nil {
		return nil, err
	}

	// Parse days JSON
	if reminder.DaysJSON != "" {
		json.Unmarshal([]byte(reminder.DaysJSON), &reminder.Days)
	}

	return reminder, nil
}

// GetRemindersByUser retrieves all reminders for a user
func (s *ReminderService) GetRemindersByUser(userID uuid.UUID) ([]domain.Reminder, error) {
	reminders, err := s.repo.GetByUserID(userID)
	if err != nil {
		return nil, err
	}

	// Parse days JSON for each reminder
	for i := range reminders {
		if reminders[i].DaysJSON != "" {
			json.Unmarshal([]byte(reminders[i].DaysJSON), &reminders[i].Days)
		}
	}

	return reminders, nil
}

// GetAllReminders retrieves all reminders
func (s *ReminderService) GetAllReminders() ([]domain.Reminder, error) {
	reminders, err := s.repo.GetAll()
	if err != nil {
		return nil, err
	}

	// Parse days JSON for each reminder
	for i := range reminders {
		if reminders[i].DaysJSON != "" {
			json.Unmarshal([]byte(reminders[i].DaysJSON), &reminders[i].Days)
		}
	}

	return reminders, nil
}

// UpdateReminder updates an existing reminder
func (s *ReminderService) UpdateReminder(id uuid.UUID, req *domain.UpdateReminderRequest) (*domain.Reminder, error) {
	reminder, err := s.repo.GetByID(id)
	if err != nil {
		return nil, err
	}

	if req.Title != nil {
		reminder.Title = *req.Title
	}
	if req.Message != nil {
		reminder.Message = *req.Message
	}
	if req.Type != nil {
		reminder.Type = *req.Type
	}
	if req.Time != nil {
		reminder.Time = *req.Time
	}
	if req.Days != nil {
		reminder.Days = *req.Days
		daysJSON, _ := json.Marshal(req.Days)
		reminder.DaysJSON = string(daysJSON)
	}
	if req.Enabled != nil {
		reminder.Enabled = *req.Enabled
	}

	if err := s.repo.Update(reminder); err != nil {
		return nil, err
	}

	return reminder, nil
}

// DeleteReminder deletes a reminder
func (s *ReminderService) DeleteReminder(id uuid.UUID) error {
	return s.repo.Delete(id)
}
