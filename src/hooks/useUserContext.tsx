import React, { createContext, useContext, useState, useEffect } from "react";

export type HealthGoal = "weight-loss" | "weight-gain" | "maintain" | "energy" | "health" | "";
export type DietPreference = "none" | "vegetarian" | "vegan" | "keto" | "paleo" | "gluten-free" | "";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "athlete" | "";

export interface UserData {
    name: string;
    age: string;
    height: string;
    weight: string;
    goal: HealthGoal;
    diet: DietPreference;
    activity: ActivityLevel;
}

interface UserContextType {
    user: UserData | null;
    isAuthenticated: boolean;
    login: (email: string) => void;
    logout: () => void;
    updateUser: (data: Partial<UserData>) => void;
    calculateBMI: () => number | null;
    getCalorieGoal: () => number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserData | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Initialize from local storage
    useEffect(() => {
        const savedUser = localStorage.getItem("nutriwell_user");
        const savedAuth = localStorage.getItem("nutriwell_auth");
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedAuth === "true") setIsAuthenticated(true);
    }, []);

    const login = (email: string) => {
        setIsAuthenticated(true);
        localStorage.setItem("nutriwell_auth", "true");
        if (!user) {
            const newUser: UserData = {
                name: email.split("@")[0],
                age: "30",
                height: "170",
                weight: "70",
                goal: "health",
                diet: "none",
                activity: "moderate",
            };
            setUser(newUser);
            localStorage.setItem("nutriwell_user", JSON.stringify(newUser));
        }
    };

    const logout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem("nutriwell_auth");
        // We keep the user data for demo purposes, but in a real app we might clear it
    };

    const updateUser = (data: Partial<UserData>) => {
        setUser((prev) => {
            const updated = prev ? { ...prev, ...data } : (data as UserData);
            localStorage.setItem("nutriwell_user", JSON.stringify(updated));
            return updated;
        });
    };

    const calculateBMI = () => {
        if (!user || !user.height || !user.weight) return null;
        const heightInMeters = parseFloat(user.height) / 100;
        const weightInKg = parseFloat(user.weight);
        if (isNaN(heightInMeters) || isNaN(weightInKg) || heightInMeters === 0) return null;
        return parseFloat((weightInKg / (heightInMeters * heightInMeters)).toFixed(1));
    };

    const getCalorieGoal = () => {
        if (!user) return 2000;

        // Simple BMR calculation (Mifflin-St Jeor Equation)
        // For simplicity, we assume male/female average
        const weight = parseFloat(user.weight) || 70;
        const height = parseFloat(user.height) || 170;
        const age = parseFloat(user.age) || 30;

        let bmr = 10 * weight + 6.25 * height - 5 * age + 5; // Male version base

        // Activity multiplier
        const multipliers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            athlete: 1.9,
        };

        const multiplier = multipliers[user.activity as keyof typeof multipliers] || 1.2;
        let goal = bmr * multiplier;

        // Adjust based on goal
        if (user.goal === "weight-loss") goal -= 500;
        if (user.goal === "weight-gain") goal += 500;

        return Math.round(goal);
    };

    return (
        <UserContext.Provider value={{
            user,
            isAuthenticated,
            login,
            logout,
            updateUser,
            calculateBMI,
            getCalorieGoal
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUserContext = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error("useUserContext must be used within a UserProvider");
    }
    return context;
};
