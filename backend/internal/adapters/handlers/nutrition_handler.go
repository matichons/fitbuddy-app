package handlers

import (
	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
)

// NutritionHandler handles nutrition-related HTTP requests
type NutritionHandler struct {
	service ports.NutritionService
}

// NewNutritionHandler creates a new nutrition handler
func NewNutritionHandler(service ports.NutritionService) *NutritionHandler {
	return &NutritionHandler{service: service}
}

// CreateNutritionPlan handles POST /api/nutrition-plan
func (h *NutritionHandler) CreateNutritionPlan(c *fiber.Ctx) error {
	var request domain.CreateNutritionPlanRequest
	if err := c.BodyParser(&request); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	// Set defaults
	if request.MealsPerDay == 0 {
		request.MealsPerDay = 3
	}
	if request.Goal == "" {
		request.Goal = domain.GoalMaintain
	}
	if request.Activity == "" {
		request.Activity = domain.ActivityModerate
	}

	plan, err := h.service.CreatePlan(&request)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(plan)
}

// GetNutritionPlan handles GET /api/nutrition-plans/:id
func (h *NutritionHandler) GetNutritionPlan(c *fiber.Ctx) error {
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
			"error": "Nutrition plan not found",
		})
	}

	return c.JSON(plan)
}

// GetAllNutritionPlans handles GET /api/nutrition-plans
func (h *NutritionHandler) GetAllNutritionPlans(c *fiber.Ctx) error {
	plans, err := h.service.GetAllPlans()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.JSON(plans)
}

// GenerateNutritionPlan handles POST /api/nutrition-plan/generate (returns without saving)
func (h *NutritionHandler) GenerateNutritionPlan(c *fiber.Ctx) error {
	var request domain.CreateNutritionPlanRequest
	if err := c.BodyParser(&request); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	// Set defaults
	if request.MealsPerDay == 0 {
		request.MealsPerDay = 3
	}
	if request.Goal == "" {
		request.Goal = domain.GoalMaintain
	}
	if request.Activity == "" {
		request.Activity = domain.ActivityModerate
	}

	plan := h.service.GeneratePlan(&request)
	return c.JSON(plan)
}
