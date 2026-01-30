package handlers

import (
	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
)

// WorkoutHandler handles workout-related HTTP requests
type WorkoutHandler struct {
	service ports.WorkoutService
}

// NewWorkoutHandler creates a new workout handler
func NewWorkoutHandler(service ports.WorkoutService) *WorkoutHandler {
	return &WorkoutHandler{service: service}
}

// CreateWorkoutPlan handles POST /api/workout-plan
func (h *WorkoutHandler) CreateWorkoutPlan(c *fiber.Ctx) error {
	var request domain.CreateWorkoutPlanRequest
	if err := c.BodyParser(&request); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	// Set defaults
	if request.DaysPerWeek == 0 {
		request.DaysPerWeek = 3
	}
	if request.Duration == 0 {
		request.Duration = 4
	}
	if request.Difficulty == "" {
		request.Difficulty = domain.DifficultyBeginner
	}
	if request.Goal == "" {
		request.Goal = domain.GoalMaintain
	}

	plan, err := h.service.CreatePlan(&request)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(plan)
}

// GetWorkoutPlan handles GET /api/workout-plans/:id
func (h *WorkoutHandler) GetWorkoutPlan(c *fiber.Ctx) error {
	idStr := c.Params("id")
	id, err := uuid.Parse(idStr)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid plan ID",
		})
	}

	plan, err := h.service.GetPlan(id)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Workout plan not found",
		})
	}

	return c.JSON(plan)
}

// GetAllWorkoutPlans handles GET /api/workout-plans
func (h *WorkoutHandler) GetAllWorkoutPlans(c *fiber.Ctx) error {
	plans, err := h.service.GetAllPlans()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.JSON(plans)
}

// GenerateWorkoutPlan handles POST /api/workout-plan/generate (returns without saving)
func (h *WorkoutHandler) GenerateWorkoutPlan(c *fiber.Ctx) error {
	var request domain.CreateWorkoutPlanRequest
	if err := c.BodyParser(&request); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	// Set defaults
	if request.DaysPerWeek == 0 {
		request.DaysPerWeek = 3
	}
	if request.Duration == 0 {
		request.Duration = 4
	}
	if request.Difficulty == "" {
		request.Difficulty = domain.DifficultyBeginner
	}
	if request.Goal == "" {
		request.Goal = domain.GoalMaintain
	}

	plan := h.service.GeneratePlan(&request)
	return c.JSON(plan)
}
