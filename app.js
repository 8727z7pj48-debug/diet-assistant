/**
 * NutriAI - Smart Diet Assistant
 * Main Application Logic
 */

// ============ STATE ============
let currentTab = 'dashboard';
let selectedFood = null;
let weightChart = null;
let currentMealPlan = null;

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    renderDashboard();
    renderFoodList();
});

function initializeApp() {
    // Initialize profile with defaults if not exists
    const profile = DataManager.getProfile();
    if (!profile.startDate) {
        DataManager.saveProfile({
            ...DEFAULT_PROFILE,
            startDate: new Date().toISOString().split('T')[0]
        });
    }

    // Set today's date for weight modal
    document.getElementById('weightDate').value = new Date().toISOString().split('T')[0];

    // Auto-select meal type based on time of day
    const hour = new Date().getHours();
    let mealType = 'snacks';
    if (hour >= 5 && hour < 11) mealType = 'breakfast';
    else if (hour >= 11 && hour < 15) mealType = 'lunch';
    else if (hour >= 18 && hour < 22) mealType = 'dinner';
    document.getElementById('mealType').value = mealType;
}

function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    // Food search
    document.getElementById('foodSearch').addEventListener('input', renderFoodList);
    document.getElementById('foodCategory').addEventListener('change', renderFoodList);

    // Forms
    document.getElementById('weightForm').addEventListener('submit', handleWeightSubmit);
    document.getElementById('mealForm').addEventListener('submit', handleMealSubmit);
    document.getElementById('profileForm').addEventListener('submit', handleProfileSubmit);
}

// ============ TAB NAVIGATION ============
function switchTab(tabId) {
    currentTab = tabId;

    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabId);
    });

    // Update panels
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === tabId);
    });

    // Refresh content
    if (tabId === 'dashboard') renderDashboard();
    else if (tabId === 'log') renderLogTab();
}

// ============ DASHBOARD ============
function renderDashboard() {
    const today = new Date().toISOString().split('T')[0];
    const profile = DataManager.getProfile();
    const totals = DataManager.getDailyTotals(today);
    const weights = DataManager.getWeights();

    // Update stats
    document.getElementById('caloriesConsumed').textContent = totals.calories;
    document.getElementById('calorieTarget').textContent = profile.dailyCalorieTarget;
    document.getElementById('proteinConsumed').textContent = `${totals.protein}g`;

    const latestWeight = DataManager.getLatestWeight();
    document.getElementById('currentWeight').textContent = latestWeight;
    document.getElementById('remainingKg').textContent = (latestWeight - profile.targetWeight).toFixed(1);

    // Update calorie ring
    const caloriePercent = Math.min(100, (totals.calories / profile.dailyCalorieTarget) * 100);
    const ring = document.getElementById('calorieRing');
    const circumference = 2 * Math.PI * 65;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference - (caloriePercent / 100) * circumference;
    document.getElementById('caloriePercent').textContent = `${Math.round(caloriePercent)}%`;

    // Update color based on remaining calories
    if (totals.calories > profile.dailyCalorieTarget) {
        ring.style.stroke = '#ef4444'; // Red when over
    }

    // Update macro bars
    updateMacroBar('protein', totals.protein, profile.macroTargets.protein);
    updateMacroBar('carbs', totals.carbs, profile.macroTargets.carbs);
    updateMacroBar('fat', totals.fat, profile.macroTargets.fat);

    // Daily tip
    const tip = SmartAssistant.getDailyTip(totals.calories, profile.dailyCalorieTarget, profile);
    if (tip) {
        const tipEl = document.getElementById('dailyTip');
        tipEl.style.display = 'flex';
        tipEl.className = `alert alert-${tip.type}`;
        tipEl.querySelector('.alert-message').textContent = tip.message;
    }

    // Weight progress
    const progress = SmartAssistant.getProgressStats(profile, weights);
    const progressEl = document.getElementById('progressStats');
    progressEl.className = `alert alert-${progress.onTrack ? 'success' : 'warning'}`;
    progressEl.querySelector('.alert-message').textContent = progress.message;

    // Render weight chart
    renderWeightChart(weights, profile);

    // Today's meals summary
    renderTodaysMeals(today);
}

function updateMacroBar(macro, current, target) {
    const percent = Math.min(100, (current / target) * 100);
    document.getElementById(`${macro}Bar`).style.width = `${percent}%`;
    document.getElementById(`${macro}Value`).textContent = `${current} / ${target}g`;
}

function renderWeightChart(weights, profile) {
    const ctx = document.getElementById('weightChart').getContext('2d');

    if (weightChart) {
        weightChart.destroy();
    }

    // Prepare data - show last 30 entries max
    const chartData = weights.slice(-30);
    const labels = chartData.map(w => {
        const date = new Date(w.date);
        return `${date.getMonth() + 1}/${date.getDate()}`;
    });
    const data = chartData.map(w => w.weight);

    // Add target line data
    const targetLine = new Array(data.length).fill(profile.targetWeight);

    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.length ? labels : ['Start'],
            datasets: [
                {
                    label: 'Weight (kg)',
                    data: data.length ? data : [profile.currentWeight],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'Target',
                    data: targetLine.length ? targetLine : [profile.targetWeight],
                    borderColor: '#f59e0b',
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: { color: '#9ca3af' }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#6b7280' }
                },
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#6b7280' },
                    min: profile.targetWeight - 5,
                    max: Math.max(...data, profile.currentWeight) + 2
                }
            }
        }
    });
}

function renderTodaysMeals(date) {
    const meals = DataManager.getMeals(date);
    const container = document.getElementById('todaysMeals');

    if (!meals.length) {
        container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🥘</div>
        <p class="empty-state-text">No meals logged yet today</p>
      </div>
    `;
        return;
    }

    const groupedByType = { breakfast: [], lunch: [], dinner: [], snacks: [] };
    meals.forEach(meal => {
        if (groupedByType[meal.mealType]) {
            groupedByType[meal.mealType].push(meal);
        }
    });

    let html = '';
    const typeEmojis = { breakfast: '☀️', lunch: '🌤️', dinner: '🌙', snacks: '🍿' };

    Object.entries(groupedByType).forEach(([type, typeMeals]) => {
        if (typeMeals.length > 0) {
            const total = typeMeals.reduce((sum, m) => sum + m.calories, 0);
            html += `<div class="meal-section">
        <div class="meal-header">
          <h4 class="meal-title">${typeEmojis[type]} ${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
          <span>${total} cal</span>
        </div>`;

            typeMeals.forEach(meal => {
                html += `
          <div class="logged-meal">
            <div class="logged-meal-info">
              <div class="logged-meal-name">${meal.name}</div>
              <div class="logged-meal-macros">P: ${meal.protein}g • C: ${meal.carbs}g • F: ${meal.fat}g</div>
            </div>
            <span class="logged-meal-calories">${meal.calories} cal</span>
          </div>`;
            });
            html += '</div>';
        }
    });

    container.innerHTML = html;
}

// ============ MEAL LOGGING TAB ============
function renderLogTab() {
    renderFoodList();
    renderLoggedMeals();
}

function renderFoodList() {
    const search = document.getElementById('foodSearch').value.toLowerCase();
    const category = document.getElementById('foodCategory').value;
    const container = document.getElementById('foodList');

    let foods = [];

    if (category === 'all') {
        Object.keys(FOOD_DATABASE).forEach(cat => {
            foods.push(...FOOD_DATABASE[cat].map(f => ({ ...f, category: cat })));
        });
    } else {
        foods = FOOD_DATABASE[category]?.map(f => ({ ...f, category })) || [];
    }

    // Filter by search
    if (search) {
        foods = foods.filter(f => f.name.toLowerCase().includes(search));
    }

    // Render
    container.innerHTML = foods.map(food => `
    <div class="food-item" onclick="selectFood('${food.id}', '${food.category}')">
      <div class="food-info">
        <div class="food-name">${food.name}</div>
        <div class="food-serving">${food.serving}</div>
      </div>
      <div class="food-calories">${food.calories} cal</div>
    </div>
  `).join('');

    if (foods.length === 0) {
        container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <p class="empty-state-text">No foods found</p>
      </div>
    `;
    }
}

function selectFood(foodId, category) {
    const food = FOOD_DATABASE[category]?.find(f => f.id === foodId);
    if (!food) return;

    selectedFood = { ...food, category };

    // Update modal
    document.getElementById('mealModalTitle').textContent = 'Add ' + food.name;
    document.getElementById('selectedFoodInfo').innerHTML = `
    <div class="card" style="margin-bottom: var(--space-lg); padding: var(--space-md);">
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-sm);">
        <span>${food.name}</span>
        <strong>${food.calories} cal</strong>
      </div>
      <div style="font-size: var(--font-size-sm); color: var(--text-muted);">
        Protein: ${food.protein}g • Carbs: ${food.carbs}g • Fat: ${food.fat}g
      </div>
      <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--space-sm);">
        Serving: ${food.serving}
      </div>
    </div>
  `;

    // Auto-select meal type based on food category
    const mealTypeMap = { breakfast: 'breakfast', lunch: 'lunch', dinner: 'dinner', snacks: 'snacks' };
    document.getElementById('mealType').value = mealTypeMap[category] || 'snacks';

    document.getElementById('servings').value = 1;
    openMealModal();
}

function renderLoggedMeals() {
    const today = new Date().toISOString().split('T')[0];
    const meals = DataManager.getMeals(today);

    const containers = {
        breakfast: document.getElementById('breakfastMeals'),
        lunch: document.getElementById('lunchMeals'),
        dinner: document.getElementById('dinnerMeals'),
        snacks: document.getElementById('snacksMeals')
    };

    const totals = { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 };

    // Clear containers
    Object.values(containers).forEach(c => c.innerHTML = '');

    meals.forEach(meal => {
        if (!containers[meal.mealType]) return;

        totals[meal.mealType] += meal.calories;

        containers[meal.mealType].innerHTML += `
      <div class="logged-meal">
        <div class="logged-meal-info">
          <div class="logged-meal-name">${meal.name}</div>
          <div class="logged-meal-macros">P: ${meal.protein}g • C: ${meal.carbs}g • F: ${meal.fat}g</div>
        </div>
        <span class="logged-meal-calories">${meal.calories} cal</span>
        <button class="delete-btn" onclick="deleteMeal('${today}', ${meal.id})">🗑️</button>
      </div>
    `;
    });

    // Update totals
    document.getElementById('breakfastTotal').textContent = `${totals.breakfast} cal`;
    document.getElementById('lunchTotal').textContent = `${totals.lunch} cal`;
    document.getElementById('dinnerTotal').textContent = `${totals.dinner} cal`;
    document.getElementById('snacksTotal').textContent = `${totals.snacks} cal`;
}

function deleteMeal(date, mealId) {
    DataManager.removeMeal(date, mealId);
    renderLoggedMeals();
    if (currentTab === 'dashboard') renderDashboard();
}

// ============ MEAL PLANNING ============
function generateWeeklyPlan() {
    const profile = DataManager.getProfile();
    const weekPlan = SmartAssistant.generateWeekPlan(profile.dailyCalorieTarget);
    currentMealPlan = weekPlan;

    // Save the plan
    DataManager.saveMealPlan({
        weekStart: new Date().toISOString().split('T')[0],
        days: weekPlan
    });

    renderMealPlan(weekPlan);
}

function renderMealPlan(weekPlan) {
    const container = document.getElementById('mealPlanGrid');

    if (!weekPlan || weekPlan.length === 0) {
        container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🗓️</div>
        <p class="empty-state-text">Click "Generate AI Plan" to create a personalized weekly meal plan</p>
      </div>
    `;
        return;
    }

    container.innerHTML = weekPlan.map(day => `
    <div class="day-card">
      <div class="day-header">
        <span>${day.day}</span>
        <span class="day-calories">${day.totalCalories || '~'} cal</span>
      </div>
      <div class="day-meal">
        <div class="day-meal-type">Breakfast</div>
        <div class="day-meal-name">${day.breakfast?.name || '-'}</div>
      </div>
      <div class="day-meal">
        <div class="day-meal-type">Lunch</div>
        <div class="day-meal-name">${day.lunch?.name || '-'}</div>
      </div>
      <div class="day-meal">
        <div class="day-meal-type">Dinner</div>
        <div class="day-meal-name">${day.dinner?.name || '-'}</div>
      </div>
      ${day.snacks?.length ? `
        <div class="day-meal">
          <div class="day-meal-type">Snacks</div>
          <div class="day-meal-name">${day.snacks.map(s => s.name).join(', ')}</div>
        </div>
      ` : ''}
    </div>
  `).join('');
}

// ============ GROCERY LIST ============
function generateGroceryList() {
    if (!currentMealPlan) {
        // Try to load from storage
        const plans = DataManager.getMealPlans();
        if (plans.length > 0) {
            currentMealPlan = plans[plans.length - 1].days;
        }
    }

    if (!currentMealPlan) {
        alert('Please generate a meal plan first!');
        switchTab('plan');
        return;
    }

    const groceries = SmartAssistant.generateGroceryList(currentMealPlan);
    renderGroceryList(groceries);
}

function renderGroceryList(groceries) {
    const container = document.getElementById('groceryList');

    if (!groceries || Object.keys(groceries).length === 0) {
        container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛍️</div>
        <p class="empty-state-text">Generate a meal plan first, then create your grocery list</p>
      </div>
    `;
        return;
    }

    const categoryEmojis = {
        'Dairy & Eggs': '🥛',
        'Grains & Pulses': '🌾',
        'Vegetables': '🥬',
        'Fruits': '🍎',
        'Spices & Others': '🧂',
        'Others': '📦'
    };

    container.innerHTML = Object.entries(groceries).map(([category, items]) => `
    <div class="grocery-category">
      <h4 class="grocery-category-title">
        <span>${categoryEmojis[category] || '📦'}</span> ${category}
      </h4>
      <div class="grocery-items">
        ${items.map(item => `
          <div class="grocery-item" onclick="this.classList.toggle('checked')">
            <div class="grocery-checkbox"></div>
            <span>${item}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// ============ MODALS ============
function openWeightModal() {
    document.getElementById('weightModal').classList.add('active');
    document.getElementById('weightDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('weightValue').value = '';
    document.getElementById('weightValue').focus();
}

function closeWeightModal() {
    document.getElementById('weightModal').classList.remove('active');
}

function openMealModal() {
    document.getElementById('mealModal').classList.add('active');
}

function closeMealModal() {
    document.getElementById('mealModal').classList.remove('active');
    selectedFood = null;
}

// ============ FORM HANDLERS ============
function handleWeightSubmit(e) {
    e.preventDefault();
    const date = document.getElementById('weightDate').value;
    const weight = parseFloat(document.getElementById('weightValue').value);

    if (!date || isNaN(weight)) {
        alert('Please enter a valid date and weight');
        return;
    }

    DataManager.addWeight(date, weight);
    closeWeightModal();
    renderDashboard();
}

function handleMealSubmit(e) {
    e.preventDefault();

    if (!selectedFood) return;

    const mealType = document.getElementById('mealType').value;
    const servings = parseFloat(document.getElementById('servings').value) || 1;
    const today = new Date().toISOString().split('T')[0];

    const meal = {
        foodId: selectedFood.id,
        name: selectedFood.name,
        mealType: mealType,
        servings: servings,
        calories: Math.round(selectedFood.calories * servings),
        protein: Math.round(selectedFood.protein * servings),
        carbs: Math.round(selectedFood.carbs * servings),
        fat: Math.round(selectedFood.fat * servings)
    };

    DataManager.addMeal(today, meal);
    closeMealModal();
    renderLoggedMeals();

    if (currentTab === 'dashboard') renderDashboard();
}

function handleProfileSubmit(e) {
    e.preventDefault();

    const profile = DataManager.getProfile();
    profile.dailyCalorieTarget = parseInt(document.getElementById('inputCalorieTarget').value) || 1600;
    profile.macroTargets.protein = parseInt(document.getElementById('inputProteinTarget').value) || 120;
    profile.targetWeight = parseInt(document.getElementById('inputTargetWeight').value) || 80;

    DataManager.saveProfile(profile);
    alert('Profile saved!');
    renderDashboard();
}

// ============ DATA IMPORT/EXPORT ============
function exportData() {
    const data = DataManager.exportData();

    // Try to copy to clipboard first (better for phone/widget sync)
    if (navigator.clipboard) {
        navigator.clipboard.writeText(data).then(() => {
            alert('✅ Data copied to clipboard! You can now use "Import Data" in the iOS Widget.\n\n(A backup file will also be downloaded if this fails)');
        }).catch(() => {
            // Fallback to file download
            downloadDataFile(data);
        });
    } else {
        downloadDataFile(data);
    }
}

function downloadDataFile(data) {
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `nutriai-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();

    URL.revokeObjectURL(url);
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const success = DataManager.importData(e.target.result);
        if (success) {
            alert('Data imported successfully!');
            location.reload();
        } else {
            alert('Failed to import data. Please check the file format.');
        }
    };
    reader.readAsText(file);
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
});
