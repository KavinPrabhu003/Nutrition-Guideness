import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  Apple,
  Beef,
  Coffee,
  Droplets,
  Flame,
  Leaf,
  Plus,
  Scale,
  Settings,
  Target,
  TrendingUp,
  Utensils,
  ChevronRight,
} from "lucide-react";

const mealPlan = [
  {
    meal: "Breakfast",
    time: "8:00 AM",
    name: "Greek Yogurt Bowl",
    calories: 350,
    icon: Coffee,
  },
  {
    meal: "Lunch",
    time: "12:30 PM",
    name: "Grilled Chicken Salad",
    calories: 520,
    icon: Leaf,
  },
  {
    meal: "Snack",
    time: "3:30 PM",
    name: "Mixed Nuts & Apple",
    calories: 200,
    icon: Apple,
  },
  {
    meal: "Dinner",
    time: "7:00 PM",
    name: "Salmon with Vegetables",
    calories: 580,
    icon: Beef,
  },
];

const wellnessTips = [
  {
    title: "Stay Hydrated",
    description: "Drink at least 8 glasses of water daily for optimal health.",
    icon: Droplets,
    bgClass: "bg-secondary",
    textClass: "text-primary",
  },
  {
    title: "Move More",
    description: "Take a 10-minute walk after meals to aid digestion.",
    icon: Activity,
    bgClass: "bg-wellness-green-light",
    textClass: "text-wellness-green",
  },
  {
    title: "Mindful Eating",
    description: "Eat slowly and without distractions for better digestion.",
    icon: Utensils,
    bgClass: "bg-wellness-coral-light",
    textClass: "text-accent",
  },
];

import { useUserContext } from "@/hooks/useUserContext";

export default function Dashboard() {
  const { user, calculateBMI, getCalorieGoal } = useUserContext();

  const bmi = calculateBMI() || 24.2;
  const getBMIStatus = (val: number) => {
    if (val < 18.5) return "Underweight";
    if (val < 25) return "Normal";
    if (val < 30) return "Overweight";
    return "Obese";
  };
  const bmiStatus = getBMIStatus(bmi);
  const dailyCalories = 0; // In a real app, we'd log this
  const calorieGoal = getCalorieGoal();
  const waterGlasses = 0;
  const waterGoal = 8;

  return (
    <Layout>
      <div className="bg-gradient-subtle min-h-screen">
        <div className="container-wide py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl md:text-3xl font-display font-bold text-foreground"
              >
                Good morning, {user?.name || "Sarah"}! 👋
              </motion.h1>
              <p className="text-muted-foreground">Here's your wellness overview for today.</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {/* BMI Card */}
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center">
                  <Scale className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-wellness-green-light text-primary">
                  {bmiStatus}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Your BMI</p>
              <p className="text-3xl font-display font-bold text-foreground">{bmi}</p>
            </Card>

            {/* Calories Card */}
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-wellness-coral-light flex items-center justify-center">
                  <Flame className="w-6 h-6 text-accent" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Calories Today</p>
              <p className="text-3xl font-display font-bold text-foreground">
                {dailyCalories}
                <span className="text-lg font-normal text-muted-foreground">
                  /{calorieGoal}
                </span>
              </p>
              <Progress value={(dailyCalories / calorieGoal) * 100} className="mt-3 h-2" />
            </Card>

            {/* Water Intake Card */}
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-primary" />
                </div>
                <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Water Intake</p>
              <p className="text-3xl font-display font-bold text-foreground">
                {waterGlasses}
                <span className="text-lg font-normal text-muted-foreground">
                  /{waterGoal} glasses
                </span>
              </p>
              <div className="flex gap-1 mt-3">
                {[...Array(waterGoal)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full ${i < waterGlasses ? "bg-primary" : "bg-secondary"
                      }`}
                  />
                ))}
              </div>
            </Card>

            {/* Progress Card */}
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-wellness-coral-light flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Weekly Goal</p>
              <p className="text-3xl font-display font-bold text-foreground">78%</p>
              <Progress value={78} className="mt-3 h-2" />
            </Card>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Meal Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-display font-semibold text-foreground">
                    Today's Meal Plan
                  </h2>
                  <Button variant="ghost" size="sm" className="text-primary gap-1">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-4">
                  {mealPlan.map((meal, index) => (
                    <div
                      key={meal.meal}
                      className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center flex-shrink-0">
                        <meal.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">{meal.meal}</p>
                          <span className="text-xs text-muted-foreground">{meal.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{meal.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{meal.calories}</p>
                        <p className="text-xs text-muted-foreground">kcal</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl bg-gradient-hero text-primary-foreground">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-primary-foreground/80">Total Daily Calories</p>
                      <p className="text-2xl font-display font-bold">{calorieGoal} kcal</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-primary-foreground/80">Remaining</p>
                      <p className="text-2xl font-display font-bold">{calorieGoal - dailyCalories} kcal</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Wellness Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card p-6">
                <h2 className="text-lg font-display font-semibold text-foreground mb-6">
                  Daily Wellness Tips
                </h2>
                <div className="space-y-4">
                  {wellnessTips.map((tip) => (
                    <div key={tip.title} className="flex gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg ${tip.bgClass} ${tip.textClass} flex items-center justify-center flex-shrink-0`}
                      >
                        <tip.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{tip.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {tip.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <h3 className="font-medium text-foreground mb-3">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="h-auto py-3">
                      <div className="text-center">
                        <Target className="w-5 h-5 mx-auto mb-1" />
                        <span className="text-xs">Set Goal</span>
                      </div>
                    </Button>
                    <Button variant="outline" size="sm" className="h-auto py-3">
                      <div className="text-center">
                        <Activity className="w-5 h-5 mx-auto mb-1" />
                        <span className="text-xs">Log Activity</span>
                      </div>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
