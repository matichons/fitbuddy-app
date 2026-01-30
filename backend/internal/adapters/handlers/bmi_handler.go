package handlers

import (
	"fitness-backend/internal/core/domain"
	"fitness-backend/internal/core/ports"

	"github.com/gofiber/fiber/v2"
)

// BMIHandler handles BMI-related HTTP requests
type BMIHandler struct {
	service ports.BMIService
}

// NewBMIHandler creates a new BMI handler
func NewBMIHandler(service ports.BMIService) *BMIHandler {
	return &BMIHandler{service: service}
}

// CalculateBMI handles POST /api/bmi
func (h *BMIHandler) CalculateBMI(c *fiber.Ctx) error {
	var request domain.BMIRequest
	if err := c.BodyParser(&request); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	if request.HeightCM <= 0 || request.WeightKG <= 0 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Height and weight must be positive values",
		})
	}

	result := h.service.Calculate(request.HeightCM, request.WeightKG)
	return c.JSON(result)
}
