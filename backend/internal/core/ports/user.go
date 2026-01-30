package ports

import (
	"fitness-backend/internal/core/domain"

	"github.com/google/uuid"
)

// UserRepository defines the user repository interface
type UserRepository interface {
	Create(user *domain.User) error
	GetByID(id uuid.UUID) (*domain.User, error)
	GetByEmail(email string) (*domain.User, error)
	Update(user *domain.User) error
	Delete(id uuid.UUID) error
}

// UserService defines the user service interface
type UserService interface {
	CreateUser(req *domain.CreateUserRequest) (*domain.User, error)
	GetUser(id uuid.UUID) (*domain.User, error)
	UpdateUser(id uuid.UUID, req *domain.UpdateUserRequest) (*domain.User, error)
	DeleteUser(id uuid.UUID) error
}
