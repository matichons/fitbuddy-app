package services

import (
	"errors"

	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/google/uuid"
)

// UserService implements the user service
type UserService struct {
	repo ports.UserRepository
}

// NewUserService creates a new user service
func NewUserService(repo ports.UserRepository) *UserService {
	return &UserService{repo: repo}
}

// CreateUser creates a new user
func (s *UserService) CreateUser(req *domain.CreateUserRequest) (*domain.User, error) {
	if req.Name == "" || req.Email == "" {
		return nil, errors.New("name and email are required")
	}

	user := &domain.User{
		Name:          req.Name,
		Email:         req.Email,
		Age:           req.Age,
		Gender:        req.Gender,
		HeightCM:      req.HeightCM,
		WeightKG:      req.WeightKG,
		ActivityLevel: req.ActivityLevel,
		Goal:          req.Goal,
	}

	if err := s.repo.Create(user); err != nil {
		return nil, err
	}

	return user, nil
}

// GetUser retrieves a user by ID
func (s *UserService) GetUser(id uuid.UUID) (*domain.User, error) {
	return s.repo.GetByID(id)
}

// UpdateUser updates an existing user
func (s *UserService) UpdateUser(id uuid.UUID, req *domain.UpdateUserRequest) (*domain.User, error) {
	user, err := s.repo.GetByID(id)
	if err != nil {
		return nil, err
	}

	if req.Name != nil {
		user.Name = *req.Name
	}
	if req.Age != nil {
		user.Age = *req.Age
	}
	if req.Gender != nil {
		user.Gender = *req.Gender
	}
	if req.HeightCM != nil {
		user.HeightCM = *req.HeightCM
	}
	if req.WeightKG != nil {
		user.WeightKG = *req.WeightKG
	}
	if req.ActivityLevel != nil {
		user.ActivityLevel = *req.ActivityLevel
	}
	if req.Goal != nil {
		user.Goal = *req.Goal
	}

	if err := s.repo.Update(user); err != nil {
		return nil, err
	}

	return user, nil
}

// DeleteUser deletes a user
func (s *UserService) DeleteUser(id uuid.UUID) error {
	return s.repo.Delete(id)
}
