package domain

// BMIRequest represents the BMI calculation request
type BMIRequest struct {
	HeightCM float64 `json:"height_cm"`
	WeightKG float64 `json:"weight_kg"`
}

// BMIResponse represents the BMI calculation result
type BMIResponse struct {
	BMI             float64                  `json:"bmi"`
	Category        string                   `json:"category"`
	Description     string                   `json:"description"`
	Recommendations []ExerciseRecommendation `json:"recommendations"`
}

// ExerciseRecommendation represents a recommended exercise
type ExerciseRecommendation struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Duration    string `json:"duration"`
	Intensity   string `json:"intensity"`
}

// BMI Categories
const (
	BMICategoryUnderweight = "underweight"
	BMICategoryNormal      = "normal"
	BMICategoryOverweight  = "overweight"
	BMICategoryObese       = "obese"
)
