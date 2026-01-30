import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BMICalculator from './pages/BMICalculator';
import WorkoutPlan from './pages/WorkoutPlan';
import NutritionPlan from './pages/NutritionPlan';
import Reminders from './pages/Reminders';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bmi" element={<BMICalculator />} />
          <Route path="/workout" element={<WorkoutPlan />} />
          <Route path="/nutrition" element={<NutritionPlan />} />
          <Route path="/reminders" element={<Reminders />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
