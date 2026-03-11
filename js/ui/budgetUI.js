// Budget tracker UI controller

import { authManager } from '../core/authManager.js';
import { budgetTracker } from '../core/budgetTracker.js';

let currentBudget = null;
let budgetDays = 3;

document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    setupBudgetForm();
    setupExpenseForm();
    loadExistingBudget();
});

function updateAuthUI() {
    const isAuth = authManager.isAuthenticated();
    const navProfile = document.getElementById('nav-profile');
    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');
  const navAdmin = document.getElementById('nav-admin');

    if (isAuth) {
        if (navProfile) navProfile.style.display = 'block';
        if (navLogin) navLogin.style.display = 'none';
        if (navLogout) navLogout.style.display = 'block';
    if (navAdmin && authManager.isAdmin()) navAdmin.style.display = 'block';
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authManager.logout();
            window.location.href = '../index.html';
        });
    }
}

function setupBudgetForm() {
    const form = document.getElementById('budget-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('budget-name').value.trim();
        const amount = parseFloat(document.getElementById('budget-amount').value);
        budgetDays = parseInt(document.getElementById('budget-days').value);

        if (!authManager.isAuthenticated()) {
            currentBudget = {
                id: 'temp',
                name,
                totalBudget: amount,
                expenses: [],
                days: budgetDays
            };
        } else {
            const user = authManager.getCurrentUser();
            currentBudget = budgetTracker.createBudget(user.id, null, amount);
            currentBudget.name = name;
            currentBudget.days = budgetDays;
        }

        displayBudget();
        form.reset();
    });
}

function setupExpenseForm() {
    const form = document.getElementById('expense-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!currentBudget) return;

        const category = document.getElementById('expense-category').value;
        const amount = parseFloat(document.getElementById('expense-amount').value);
        const description = document.getElementById('expense-description').value.trim();

        const expense = { category, amount, description };

        if (currentBudget.id === 'temp') {
            currentBudget.expenses.push({
                ...expense,
                id: Date.now().toString(),
                date: new Date().toISOString()
            });
        } else {
            budgetTracker.addExpense(currentBudget.id, expense);
            currentBudget = budgetTracker.getBudget(currentBudget.id);
        }

        displayBudget();
        form.reset();
    });
}

function loadExistingBudget() {
    if (!authManager.isAuthenticated()) return;

    const user = authManager.getCurrentUser();
    const budgets = budgetTracker.getUserBudgets(user.id);

    if (budgets.length > 0) {
        currentBudget = budgets[budgets.length - 1];
        budgetDays = currentBudget.days || 3;
        displayBudget();
    }
}

function displayBudget() {
    if (!currentBudget) return;

    document.getElementById('budget-display').style.display = 'none';
    document.getElementById('budget-details').style.display = 'block';
    document.getElementById('add-expense-card').style.display = 'block';

    const totalBudget = currentBudget.totalBudget;
    const totalExpenses = currentBudget.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const remaining = totalBudget - totalExpenses;
    const percentage = (totalExpenses / totalBudget) * 100;

    document.getElementById('total-budget').textContent = totalBudget.toFixed(2);
    document.getElementById('total-expenses').textContent = totalExpenses.toFixed(2);
    document.getElementById('remaining-budget').textContent = remaining.toFixed(2);

    const remainingDisplay = document.getElementById('remaining-budget-display');
    if (remaining < 0) {
        remainingDisplay.classList.add('text-danger');
        remainingDisplay.classList.remove('text-success');
    } else {
        remainingDisplay.classList.add('text-success');
        remainingDisplay.classList.remove('text-danger');
    }

    const progressBar = document.getElementById('budget-progress');
    progressBar.style.width = `${Math.min(percentage, 100)}%`;
    document.getElementById('budget-percentage').textContent = `${percentage.toFixed(1)}%`;

    if (percentage > 90) {
        progressBar.classList.remove('bg-success');
        progressBar.classList.add('bg-danger');
    } else if (percentage > 70) {
        progressBar.classList.remove('bg-success', 'bg-danger');
        progressBar.classList.add('bg-warning');
    } else {
        progressBar.classList.remove('bg-warning', 'bg-danger');
        progressBar.classList.add('bg-success');
    }

    const perDayBudget = totalBudget / budgetDays;
    const perDaySpent = totalExpenses / budgetDays;
    document.getElementById('per-day-budget').textContent = perDayBudget.toFixed(2);
    document.getElementById('per-day-spent').textContent = perDaySpent.toFixed(2);

    displayCategoryBreakdown();
    displayExpenseHistory();
}

function displayCategoryBreakdown() {
    const container = document.getElementById('category-breakdown');
    if (!container || !currentBudget) return;

    const byCategory = {};
    currentBudget.expenses.forEach(exp => {
        if (!byCategory[exp.category]) {
            byCategory[exp.category] = 0;
        }
        byCategory[exp.category] += exp.amount;
    });

    const totalExpenses = currentBudget.expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const html = Object.entries(byCategory).map(([category, amount]) => {
        const percentage = (amount / totalExpenses) * 100;
        return `
      <div class="mb-3">
        <div class="d-flex justify-content-between mb-1">
          <span class="text-capitalize">${category}</span>
          <strong>₹${amount.toFixed(2)}</strong>
        </div>
        <div class="progress">
          <div class="progress-bar bg-primary" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
    }).join('');

    container.innerHTML = html || '<p class="text-muted">No expenses yet</p>';
}

function displayExpenseHistory() {
    const tbody = document.getElementById('expenses-table');
    if (!tbody || !currentBudget) return;

    if (currentBudget.expenses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No expenses recorded</td></tr>';
        return;
    }

    const html = currentBudget.expenses.reverse().map(exp => `
    <tr>
      <td>${new Date(exp.date).toLocaleDateString()}</td>
      <td><span class="badge bg-secondary text-capitalize">${exp.category}</span></td>
      <td>${exp.description}</td>
      <td class="text-end"><strong>₹${exp.amount.toFixed(2)}</strong></td>
    </tr>
  `).join('');

    tbody.innerHTML = html;
}

