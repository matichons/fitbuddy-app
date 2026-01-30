package main

import (
	"log"
	"os"

	"fitness-backend/internal/adapters/handlers"
	"fitness-backend/internal/adapters/repositories"
	"fitness-backend/internal/core/services"
	"fitness-backend/pkg/config"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
)

func main() {
	// Initialize database
	db, err := config.InitDB()
	if err != nil {
		log.Printf("Warning: Could not connect to database: %v", err)
		log.Println("Running without database persistence...")
	}

	// Initialize repositories (adapters)
	userRepo := repositories.NewUserRepository(db)
	workoutRepo := repositories.NewWorkoutRepository(db)
	nutritionRepo := repositories.NewNutritionRepository(db)
	reminderRepo := repositories.NewReminderRepository(db)

	// Initialize services (core business logic)
	bmiService := services.NewBMIService()
	workoutService := services.NewWorkoutService(workoutRepo)
	nutritionService := services.NewNutritionService(nutritionRepo)
	reminderService := services.NewReminderService(reminderRepo)
	userService := services.NewUserService(userRepo)

	// Initialize HTTP handlers (adapters)
	bmiHandler := handlers.NewBMIHandler(bmiService)
	workoutHandler := handlers.NewWorkoutHandler(workoutService)
	nutritionHandler := handlers.NewNutritionHandler(nutritionService)
	reminderHandler := handlers.NewReminderHandler(reminderService)
	userHandler := handlers.NewUserHandler(userService)

	// Create Fiber app
	app := fiber.New(fiber.Config{
		AppName: "FitBuddy API v1.0",
	})

	// Middleware
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowMethods: "GET,POST,PUT,DELETE,OPTIONS",
		AllowHeaders: "Origin,Content-Type,Accept,Authorization",
	}))

	// API Routes
	api := app.Group("/api")

	// Health check
	api.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "ok",
			"message": "FitBuddy API is running! 🏋️",
		})
	})

	// BMI routes
	api.Post("/bmi", bmiHandler.CalculateBMI)

	// User routes
	api.Post("/users", userHandler.CreateUser)
	api.Get("/users/:id", userHandler.GetUser)
	api.Put("/users/:id", userHandler.UpdateUser)

	// Workout routes
	api.Post("/workout-plan", workoutHandler.GenerateWorkoutPlan)
	api.Get("/workout-plans", workoutHandler.GetAllWorkoutPlans)
	api.Get("/workout-plans/:id", workoutHandler.GetWorkoutPlan)

	// Nutrition routes
	api.Post("/nutrition-plan", nutritionHandler.GenerateNutritionPlan)
	api.Get("/nutrition-plans", nutritionHandler.GetAllNutritionPlans)
	api.Get("/nutrition-plans/:id", nutritionHandler.GetNutritionPlan)

	// Reminder routes
	api.Get("/reminders", reminderHandler.GetAllReminders)
	api.Post("/reminders", reminderHandler.CreateReminder)
	api.Put("/reminders/:id", reminderHandler.UpdateReminder)
	api.Delete("/reminders/:id", reminderHandler.DeleteReminder)

	// Get port from environment or default
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("🏋️ FitBuddy API Server running on http://localhost:%s", port)
	log.Fatal(app.Listen(":" + port))
}
