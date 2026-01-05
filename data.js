/**
 * Diet Assistant - Data Management Layer
 * Handles food database, storage, and data operations
 */

// ============ FOOD DATABASE (Ovo-Vegetarian, Indian Focus) ============
const FOOD_DATABASE = {
    breakfast: [
        { id: 'oats_masala', name: 'Masala Oats', calories: 180, protein: 6, carbs: 32, fat: 4, serving: '1 bowl (40g dry)' },
        { id: 'oats_banana', name: 'Oats with Banana & Honey', calories: 280, protein: 8, carbs: 52, fat: 5, serving: '1 bowl' },
        { id: 'oats_milk', name: 'Oats with Milk', calories: 220, protein: 10, carbs: 35, fat: 6, serving: '1 bowl' },
        { id: 'poha', name: 'Poha (Flattened Rice)', calories: 270, protein: 5, carbs: 45, fat: 8, serving: '1 plate' },
        { id: 'upma', name: 'Upma', calories: 250, protein: 6, carbs: 40, fat: 8, serving: '1 bowl' },
        { id: 'idli', name: 'Idli (2 pieces)', calories: 130, protein: 4, carbs: 24, fat: 1, serving: '2 pieces' },
        { id: 'dosa_plain', name: 'Plain Dosa', calories: 170, protein: 4, carbs: 30, fat: 4, serving: '1 dosa' },
        { id: 'paratha_aloo', name: 'Aloo Paratha', calories: 300, protein: 7, carbs: 45, fat: 10, serving: '1 paratha' },
        { id: 'boiled_eggs', name: 'Boiled Eggs', calories: 155, protein: 13, carbs: 1, fat: 11, serving: '2 eggs' },
        { id: 'egg_bhurji', name: 'Egg Bhurji', calories: 220, protein: 14, carbs: 4, fat: 16, serving: '2 eggs' },
        { id: 'bread_butter', name: 'Bread with Butter', calories: 200, protein: 5, carbs: 28, fat: 8, serving: '2 slices' },
        { id: 'smoothie_banana', name: 'Banana Smoothie', calories: 180, protein: 6, carbs: 32, fat: 4, serving: '1 glass' },
    ],
    lunch: [
        { id: 'dal_rice', name: 'Dal Rice', calories: 400, protein: 14, carbs: 65, fat: 10, serving: '1 plate' },
        { id: 'rajma_rice', name: 'Rajma Chawal', calories: 450, protein: 16, carbs: 70, fat: 12, serving: '1 plate' },
        { id: 'chole_rice', name: 'Chole Chawal', calories: 480, protein: 15, carbs: 72, fat: 14, serving: '1 plate' },
        { id: 'paneer_curry', name: 'Paneer Curry + 2 Roti', calories: 500, protein: 22, carbs: 50, fat: 24, serving: '1 serving' },
        { id: 'mixed_veg', name: 'Mixed Veg + Rice', calories: 380, protein: 10, carbs: 60, fat: 12, serving: '1 plate' },
        { id: 'sambar_rice', name: 'Sambar Rice', calories: 350, protein: 12, carbs: 58, fat: 8, serving: '1 plate' },
        { id: 'palak_paneer', name: 'Palak Paneer + 2 Roti', calories: 520, protein: 24, carbs: 48, fat: 26, serving: '1 serving' },
        { id: 'dal_tadka', name: 'Dal Tadka + 2 Roti', calories: 420, protein: 18, carbs: 55, fat: 14, serving: '1 serving' },
        { id: 'khichdi', name: 'Khichdi', calories: 320, protein: 12, carbs: 50, fat: 8, serving: '1 bowl' },
        { id: 'veg_biryani', name: 'Veg Biryani', calories: 450, protein: 12, carbs: 65, fat: 16, serving: '1 plate' },
        { id: 'egg_curry', name: 'Egg Curry + 2 Roti', calories: 480, protein: 20, carbs: 50, fat: 22, serving: '1 serving' },
        { id: 'thali_mini', name: 'Mini Thali (Dal, Sabzi, Roti, Rice)', calories: 550, protein: 18, carbs: 75, fat: 18, serving: '1 thali' },
    ],
    dinner: [
        { id: 'roti_sabzi', name: '2 Roti + Sabzi', calories: 350, protein: 10, carbs: 50, fat: 12, serving: '1 serving' },
        { id: 'dal_roti', name: 'Dal + 2 Roti', calories: 380, protein: 16, carbs: 52, fat: 12, serving: '1 serving' },
        { id: 'paneer_roti', name: 'Paneer Bhurji + 2 Roti', calories: 480, protein: 24, carbs: 48, fat: 22, serving: '1 serving' },
        { id: 'soup_bread', name: 'Vegetable Soup + Bread', calories: 220, protein: 6, carbs: 35, fat: 6, serving: '1 bowl + 2 slices' },
        { id: 'salad_paneer', name: 'Paneer Salad', calories: 280, protein: 18, carbs: 15, fat: 18, serving: '1 bowl' },
        { id: 'omelette_roti', name: 'Omelette + 2 Roti', calories: 400, protein: 18, carbs: 45, fat: 16, serving: '1 serving' },
        { id: 'moong_dal_chilla', name: 'Moong Dal Chilla (2)', calories: 250, protein: 14, carbs: 30, fat: 8, serving: '2 pieces' },
        { id: 'veg_pulao', name: 'Veg Pulao (Light)', calories: 320, protein: 8, carbs: 52, fat: 10, serving: '1 plate' },
    ],
    snacks: [
        { id: 'chai', name: 'Chai (with milk)', calories: 80, protein: 2, carbs: 10, fat: 3, serving: '1 cup' },
        { id: 'coffee', name: 'Coffee (with milk)', calories: 60, protein: 2, carbs: 6, fat: 3, serving: '1 cup' },
        { id: 'biscuits', name: 'Digestive Biscuits', calories: 140, protein: 2, carbs: 22, fat: 5, serving: '4 pieces' },
        { id: 'banana', name: 'Banana', calories: 105, protein: 1, carbs: 27, fat: 0, serving: '1 medium' },
        { id: 'apple', name: 'Apple', calories: 95, protein: 0, carbs: 25, fat: 0, serving: '1 medium' },
        { id: 'almonds', name: 'Almonds', calories: 165, protein: 6, carbs: 6, fat: 14, serving: '10 pieces' },
        { id: 'makhana', name: 'Roasted Makhana', calories: 110, protein: 4, carbs: 20, fat: 1, serving: '1 cup' },
        { id: 'sprouts', name: 'Sprouts Chaat', calories: 150, protein: 10, carbs: 22, fat: 2, serving: '1 bowl' },
        { id: 'greek_yogurt', name: 'Greek Yogurt', calories: 130, protein: 12, carbs: 8, fat: 5, serving: '1 cup' },
        { id: 'lassi', name: 'Sweet Lassi', calories: 180, protein: 6, carbs: 28, fat: 5, serving: '1 glass' },
        { id: 'buttermilk', name: 'Chaas / Buttermilk', calories: 40, protein: 2, carbs: 4, fat: 2, serving: '1 glass' },
        { id: 'samosa', name: 'Samosa', calories: 260, protein: 4, carbs: 30, fat: 14, serving: '1 piece' },
        { id: 'dhokla', name: 'Dhokla (4 pieces)', calories: 160, protein: 6, carbs: 28, fat: 3, serving: '4 pieces' },
        { id: 'boiled_egg_snack', name: 'Boiled Egg', calories: 78, protein: 6, carbs: 1, fat: 5, serving: '1 egg' },
    ]
};

// ============ USER PROFILE DEFAULTS ============
const DEFAULT_PROFILE = {
    currentWeight: 94,
    targetWeight: 80,
    startDate: new Date().toISOString().split('T')[0],
    targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 6 months
    activityLevel: 'sedentary',
    dailyCalorieTarget: 1600, // Sedentary + deficit for weight loss
    macroTargets: {
        protein: 120, // grams (30% of 1600 cal)
        carbs: 180,   // grams (45% of 1600 cal)
        fat: 45       // grams (25% of 1600 cal)
    },
    cuisine: 'indian',
    dietType: 'ovo-vegetarian'
};

// ============ STORAGE KEYS ============
const STORAGE_KEYS = {
    profile: 'diet_profile',
    meals: 'diet_meals',
    weights: 'diet_weights',
    mealPlans: 'diet_meal_plans',
    groceryLists: 'diet_grocery_lists'
};

// ============ DATA OPERATIONS ============
const DataManager = {
    // Profile
    getProfile() {
        const stored = localStorage.getItem(STORAGE_KEYS.profile);
        return stored ? JSON.parse(stored) : { ...DEFAULT_PROFILE };
    },

    saveProfile(profile) {
        localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    },

    // Meals (Daily food log)
    getMeals(date = null) {
        const stored = localStorage.getItem(STORAGE_KEYS.meals);
        const allMeals = stored ? JSON.parse(stored) : {};
        if (date) {
            return allMeals[date] || [];
        }
        return allMeals;
    },

    addMeal(date, meal) {
        const allMeals = this.getMeals();
        if (!allMeals[date]) {
            allMeals[date] = [];
        }
        meal.id = Date.now();
        allMeals[date].push(meal);
        localStorage.setItem(STORAGE_KEYS.meals, JSON.stringify(allMeals));
        return meal;
    },

    removeMeal(date, mealId) {
        const allMeals = this.getMeals();
        if (allMeals[date]) {
            allMeals[date] = allMeals[date].filter(m => m.id !== mealId);
            localStorage.setItem(STORAGE_KEYS.meals, JSON.stringify(allMeals));
        }
    },

    getDailyTotals(date) {
        const meals = this.getMeals(date);
        return meals.reduce((acc, meal) => ({
            calories: acc.calories + (meal.calories || 0),
            protein: acc.protein + (meal.protein || 0),
            carbs: acc.carbs + (meal.carbs || 0),
            fat: acc.fat + (meal.fat || 0)
        }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
    },

    // Weights
    getWeights() {
        const stored = localStorage.getItem(STORAGE_KEYS.weights);
        return stored ? JSON.parse(stored) : [];
    },

    addWeight(date, weight) {
        const weights = this.getWeights();
        const existing = weights.findIndex(w => w.date === date);
        if (existing >= 0) {
            weights[existing].weight = weight;
        } else {
            weights.push({ date, weight });
        }
        weights.sort((a, b) => new Date(a.date) - new Date(b.date));
        localStorage.setItem(STORAGE_KEYS.weights, JSON.stringify(weights));
    },

    getLatestWeight() {
        const weights = this.getWeights();
        return weights.length > 0 ? weights[weights.length - 1].weight : DEFAULT_PROFILE.currentWeight;
    },

    // Meal Plans
    getMealPlans() {
        const stored = localStorage.getItem(STORAGE_KEYS.mealPlans);
        return stored ? JSON.parse(stored) : [];
    },

    saveMealPlan(plan) {
        const plans = this.getMealPlans();
        plan.id = Date.now();
        plan.createdAt = new Date().toISOString();
        plans.push(plan);
        localStorage.setItem(STORAGE_KEYS.mealPlans, JSON.stringify(plans));
        return plan;
    },

    // Grocery Lists
    getGroceryLists() {
        const stored = localStorage.getItem(STORAGE_KEYS.groceryLists);
        return stored ? JSON.parse(stored) : [];
    },

    saveGroceryList(list) {
        const lists = this.getGroceryLists();
        list.id = Date.now();
        list.createdAt = new Date().toISOString();
        lists.push(list);
        localStorage.setItem(STORAGE_KEYS.groceryLists, JSON.stringify(lists));
        return list;
    },

    // Export/Import for sync
    exportData() {
        return JSON.stringify({
            profile: this.getProfile(),
            meals: this.getMeals(),
            weights: this.getWeights(),
            mealPlans: this.getMealPlans(),
            groceryLists: this.getGroceryLists(),
            exportedAt: new Date().toISOString()
        }, null, 2);
    },

    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.profile) localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(data.profile));
            if (data.meals) localStorage.setItem(STORAGE_KEYS.meals, JSON.stringify(data.meals));
            if (data.weights) localStorage.setItem(STORAGE_KEYS.weights, JSON.stringify(data.weights));
            if (data.mealPlans) localStorage.setItem(STORAGE_KEYS.mealPlans, JSON.stringify(data.mealPlans));
            if (data.groceryLists) localStorage.setItem(STORAGE_KEYS.groceryLists, JSON.stringify(data.groceryLists));
            return true;
        } catch (e) {
            console.error('Import failed:', e);
            return false;
        }
    },

    clearAllData() {
        Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    }
};

// ============ AI/SMART FEATURES ============
const SmartAssistant = {
    // Generate daily recommendations based on remaining calories
    getDailyTip(consumed, target, profile) {
        const remaining = target - consumed;
        const percentUsed = (consumed / target) * 100;

        if (remaining < 0) {
            return {
                type: 'warning',
                message: `You're ${Math.abs(remaining)} cal over today. Consider a light walk or skip the evening snack.`
            };
        } else if (percentUsed < 30 && new Date().getHours() > 12) {
            return {
                type: 'info',
                message: `You've only consumed ${Math.round(percentUsed)}% of your daily target. Don't skip meals!`
            };
        } else if (remaining < 300 && new Date().getHours() < 18) {
            return {
                type: 'warning',
                message: `Only ${remaining} cal left. Save room for dinner - try a light soup or salad.`
            };
        } else if (remaining > 0) {
            return {
                type: 'success',
                message: `${remaining} cal remaining. You're on track! 💪`
            };
        }
        return null;
    },

    // Generate meal suggestions based on remaining macros
    suggestMeals(remainingCals, mealType, recentMeals = []) {
        const recentIds = recentMeals.map(m => m.foodId);
        const category = FOOD_DATABASE[mealType] || FOOD_DATABASE.snacks;

        return category
            .filter(food => food.calories <= remainingCals && !recentIds.includes(food.id))
            .sort((a, b) => b.protein - a.protein) // Prioritize protein
            .slice(0, 5);
    },

    // Generate a day's meal plan within calorie budget
    generateDayPlan(calorieTarget, excludeIds = []) {
        const plan = { breakfast: null, lunch: null, dinner: null, snacks: [] };
        let remaining = calorieTarget;

        // Breakfast: ~20% of calories (prioritize oats as user prefers)
        const breakfastTarget = calorieTarget * 0.2;
        const oatsOptions = FOOD_DATABASE.breakfast.filter(f => f.id.includes('oats'));
        plan.breakfast = oatsOptions[Math.floor(Math.random() * oatsOptions.length)] ||
            this._pickBest(FOOD_DATABASE.breakfast, breakfastTarget, excludeIds);
        remaining -= plan.breakfast.calories;

        // Lunch: ~35% of calories
        const lunchTarget = calorieTarget * 0.35;
        plan.lunch = this._pickBest(FOOD_DATABASE.lunch, lunchTarget, excludeIds);
        remaining -= plan.lunch.calories;

        // Dinner: ~30% of calories
        const dinnerTarget = calorieTarget * 0.30;
        plan.dinner = this._pickBest(FOOD_DATABASE.dinner, dinnerTarget, excludeIds);
        remaining -= plan.dinner.calories;

        // Snacks: remaining ~15%
        if (remaining > 50) {
            const snack = this._pickBest(FOOD_DATABASE.snacks, remaining, excludeIds);
            if (snack) plan.snacks.push(snack);
        }

        plan.totalCalories = calorieTarget - remaining + (plan.snacks[0]?.calories || 0);
        return plan;
    },

    _pickBest(options, targetCal, excludeIds) {
        const valid = options.filter(f =>
            f.calories <= targetCal * 1.2 &&
            f.calories >= targetCal * 0.5 &&
            !excludeIds.includes(f.id)
        );
        if (valid.length === 0) return options[0];
        // Pick randomly from valid options for variety
        return valid[Math.floor(Math.random() * valid.length)];
    },

    // Generate weekly meal plan
    generateWeekPlan(calorieTarget) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const usedRecently = [];

        return days.map(day => {
            const dayPlan = this.generateDayPlan(calorieTarget, usedRecently);
            // Track what we've used to add variety
            usedRecently.push(dayPlan.breakfast.id, dayPlan.lunch.id, dayPlan.dinner.id);
            if (usedRecently.length > 10) usedRecently.splice(0, 4);
            return { day, ...dayPlan };
        });
    },

    // Generate grocery list from meal plan
    generateGroceryList(weekPlan) {
        const ingredients = {};

        // Map common foods to basic ingredients
        const ingredientMap = {
            oats: ['Oats (500g)', 'Milk (1L)'],
            banana: ['Bananas (6)', 'Honey'],
            poha: ['Poha (500g)', 'Onions', 'Green Chillies', 'Curry Leaves'],
            idli: ['Idli Batter', 'Sambar Powder', 'Coconut Chutney'],
            dosa: ['Dosa Batter', 'Potato', 'Onions'],
            dal: ['Toor Dal (500g)', 'Onions', 'Tomatoes', 'Ghee'],
            rajma: ['Rajma (500g)', 'Onions', 'Tomatoes', 'Ginger-Garlic'],
            chole: ['Chickpeas (500g)', 'Onions', 'Chole Masala'],
            paneer: ['Paneer (400g)', 'Onions', 'Tomatoes', 'Cream'],
            egg: ['Eggs (12)', 'Onions', 'Tomatoes', 'Green Chillies'],
            roti: ['Wheat Flour (1kg)', 'Ghee'],
            rice: ['Basmati Rice (1kg)'],
            sabzi: ['Mixed Vegetables', 'Onions', 'Tomatoes', 'Ginger-Garlic'],
            chai: ['Tea Leaves', 'Milk (1L)', 'Sugar'],
            fruit: ['Apples (4)', 'Bananas (6)'],
            default: ['General Groceries']
        };

        weekPlan.forEach(day => {
            [day.breakfast, day.lunch, day.dinner, ...(day.snacks || [])].forEach(meal => {
                if (!meal) return;
                const key = Object.keys(ingredientMap).find(k => meal.id?.includes(k) || meal.name?.toLowerCase().includes(k));
                const items = ingredientMap[key] || ingredientMap.default;
                items.forEach(item => {
                    ingredients[item] = (ingredients[item] || 0) + 1;
                });
            });
        });

        // Categorize ingredients
        const categories = {
            'Dairy & Eggs': ['Milk', 'Paneer', 'Eggs', 'Ghee', 'Cream', 'Yogurt', 'Curd', 'Butter'],
            'Grains & Pulses': ['Rice', 'Oats', 'Wheat', 'Dal', 'Rajma', 'Chickpeas', 'Poha', 'Flour'],
            'Vegetables': ['Onions', 'Tomatoes', 'Potato', 'Mixed Vegetables', 'Ginger', 'Garlic'],
            'Fruits': ['Bananas', 'Apples', 'Fruit'],
            'Spices & Others': ['Masala', 'Chillies', 'Curry Leaves', 'Honey', 'Tea', 'Sugar', 'Salt']
        };

        const categorized = {};
        Object.keys(ingredients).forEach(item => {
            let foundCat = 'Others';
            for (const [cat, keywords] of Object.entries(categories)) {
                if (keywords.some(k => item.toLowerCase().includes(k.toLowerCase()))) {
                    foundCat = cat;
                    break;
                }
            }
            if (!categorized[foundCat]) categorized[foundCat] = [];
            categorized[foundCat].push(item);
        });

        return categorized;
    },

    // Calculate progress and estimated completion
    getProgressStats(profile, weights) {
        if (weights.length < 2) {
            return {
                progressKg: 0,
                progressPercent: 0,
                weeklyAvgLoss: 0,
                estimatedCompletion: profile.targetDate,
                onTrack: true,
                message: 'Start logging your weight to see progress!'
            };
        }

        const startWeight = weights[0].weight;
        const currentWeight = weights[weights.length - 1].weight;
        const targetWeight = profile.targetWeight;

        const totalToLose = startWeight - targetWeight;
        const lost = startWeight - currentWeight;
        const progressPercent = Math.min(100, (lost / totalToLose) * 100);

        // Calculate weekly average
        const firstDate = new Date(weights[0].date);
        const lastDate = new Date(weights[weights.length - 1].date);
        const weeksPassed = Math.max(1, (lastDate - firstDate) / (7 * 24 * 60 * 60 * 1000));
        const weeklyAvgLoss = lost / weeksPassed;

        // Estimate completion
        const remainingToLose = currentWeight - targetWeight;
        const weeksNeeded = weeklyAvgLoss > 0 ? remainingToLose / weeklyAvgLoss : 52;
        const estimatedDate = new Date(Date.now() + weeksNeeded * 7 * 24 * 60 * 60 * 1000);

        const targetDate = new Date(profile.targetDate);
        const onTrack = estimatedDate <= targetDate;

        let message;
        if (remainingToLose <= 0) {
            message = '🎉 Congratulations! You\'ve reached your goal!';
        } else if (onTrack) {
            message = `📈 Great progress! You're on track to reach ${targetWeight}kg.`;
        } else {
            message = `⚠️ Slightly behind schedule. Try to maintain a 500+ cal deficit.`;
        }

        return {
            progressKg: lost.toFixed(1),
            progressPercent: progressPercent.toFixed(0),
            weeklyAvgLoss: weeklyAvgLoss.toFixed(2),
            estimatedCompletion: estimatedDate.toISOString().split('T')[0],
            onTrack,
            message,
            currentWeight,
            targetWeight,
            remainingKg: remainingToLose.toFixed(1)
        };
    }
};

// Export for use in app.js
window.FOOD_DATABASE = FOOD_DATABASE;
window.DataManager = DataManager;
window.SmartAssistant = SmartAssistant;
window.DEFAULT_PROFILE = DEFAULT_PROFILE;
