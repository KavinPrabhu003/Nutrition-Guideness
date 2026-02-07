import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Layout } from "@/components/layout";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  User,
  Target,
  Utensils,
  Activity,
  Check
} from "lucide-react";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Health Goals", icon: Target },
  { id: 3, title: "Diet Preferences", icon: Utensils },
  { id: 4, title: "Activity Level", icon: Activity },
];

const healthGoals = [
  { id: "weight-loss", label: "Lose Weight", description: "Shed pounds and feel lighter" },
  { id: "weight-gain", label: "Gain Weight", description: "Build muscle and add healthy mass" },
  { id: "maintain", label: "Maintain Weight", description: "Keep your current healthy weight" },
  { id: "energy", label: "Boost Energy", description: "Feel more energetic throughout the day" },
  { id: "health", label: "Improve Health", description: "Focus on overall wellness and nutrition" },
];

const dietPreferences = [
  { id: "none", label: "No Restrictions", description: "I eat everything" },
  { id: "vegetarian", label: "Vegetarian", description: "No meat or fish" },
  { id: "vegan", label: "Vegan", description: "No animal products" },
  { id: "keto", label: "Keto", description: "Low carb, high fat" },
  { id: "paleo", label: "Paleo", description: "Whole foods, no grains" },
  { id: "gluten-free", label: "Gluten-Free", description: "No gluten-containing foods" },
];

const activityLevels = [
  { id: "sedentary", label: "Sedentary", description: "Little to no exercise" },
  { id: "light", label: "Lightly Active", description: "Light exercise 1-3 days/week" },
  { id: "moderate", label: "Moderately Active", description: "Moderate exercise 3-5 days/week" },
  { id: "active", label: "Very Active", description: "Hard exercise 6-7 days/week" },
  { id: "athlete", label: "Athlete", description: "Intense training daily" },
];

import { useUserContext } from "@/hooks/useUserContext";

export default function Assessment() {
  const navigate = useNavigate();
  const { updateUser, login } = useUserContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    height: "",
    weight: "",
    goal: "",
    diet: "",
    activity: "",
  });

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete assessment
      console.log("Assessment completed:", formData);
      updateUser(formData as any);
      login(formData.name + "@example.com"); // Mock login
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const isStepComplete = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.age && formData.height && formData.weight;
      case 2:
        return formData.goal;
      case 3:
        return formData.diet;
      case 4:
        return formData.activity;
      default:
        return false;
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-subtle">
        <div className="container-narrow py-12">
          {/* Progress */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${currentStep > step.id
                        ? "bg-gradient-hero text-primary-foreground"
                        : currentStep === step.id
                          ? "bg-gradient-hero text-primary-foreground shadow-glow"
                          : "bg-muted text-muted-foreground"
                      }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-1 w-16 md:w-24 lg:w-32 mx-2 rounded-full transition-colors ${currentStep > step.id ? "bg-primary" : "bg-muted"
                        }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h2 className="text-sm font-medium text-muted-foreground mb-1">
                Step {currentStep} of 4
              </h2>
              <h1 className="text-2xl font-display font-bold text-foreground">
                {steps[currentStep - 1].title}
              </h1>
            </div>
          </div>

          {/* Form Steps */}
          <div className="glass-card p-8 md:p-12">
            <AnimatePresence mode="wait">
              {/* Step 1: Personal Info */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">What's your name?</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">How old are you?</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      value={formData.age}
                      onChange={(e) => updateFormData("age", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="height">Height (cm)</Label>
                      <Input
                        id="height"
                        type="number"
                        placeholder="170"
                        value={formData.height}
                        onChange={(e) => updateFormData("height", e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input
                        id="weight"
                        type="number"
                        placeholder="70"
                        value={formData.weight}
                        onChange={(e) => updateFormData("weight", e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Health Goals */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <p className="text-muted-foreground mb-6">
                    What's your primary health goal?
                  </p>
                  <RadioGroup
                    value={formData.goal}
                    onValueChange={(value) => updateFormData("goal", value)}
                    className="space-y-3"
                  >
                    {healthGoals.map((goal) => (
                      <label
                        key={goal.id}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.goal === goal.id
                            ? "border-primary bg-wellness-green-light"
                            : "border-border hover:border-primary/50"
                          }`}
                      >
                        <RadioGroupItem value={goal.id} id={goal.id} />
                        <div>
                          <p className="font-medium text-foreground">{goal.label}</p>
                          <p className="text-sm text-muted-foreground">{goal.description}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </motion.div>
              )}

              {/* Step 3: Diet Preferences */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <p className="text-muted-foreground mb-6">
                    Do you have any dietary preferences or restrictions?
                  </p>
                  <RadioGroup
                    value={formData.diet}
                    onValueChange={(value) => updateFormData("diet", value)}
                    className="grid grid-cols-1 md:grid-cols-2 gap-3"
                  >
                    {dietPreferences.map((diet) => (
                      <label
                        key={diet.id}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.diet === diet.id
                            ? "border-primary bg-wellness-green-light"
                            : "border-border hover:border-primary/50"
                          }`}
                      >
                        <RadioGroupItem value={diet.id} id={diet.id} />
                        <div>
                          <p className="font-medium text-foreground">{diet.label}</p>
                          <p className="text-sm text-muted-foreground">{diet.description}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </motion.div>
              )}

              {/* Step 4: Activity Level */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <p className="text-muted-foreground mb-6">
                    How would you describe your activity level?
                  </p>
                  <RadioGroup
                    value={formData.activity}
                    onValueChange={(value) => updateFormData("activity", value)}
                    className="space-y-3"
                  >
                    {activityLevels.map((level) => (
                      <label
                        key={level.id}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.activity === level.id
                            ? "border-primary bg-wellness-green-light"
                            : "border-border hover:border-primary/50"
                          }`}
                      >
                        <RadioGroupItem value={level.id} id={level.id} />
                        <div>
                          <p className="font-medium text-foreground">{level.label}</p>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                variant="hero"
                onClick={handleNext}
                disabled={!isStepComplete()}
                className="gap-2"
              >
                {currentStep === 4 ? "Complete" : "Continue"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
