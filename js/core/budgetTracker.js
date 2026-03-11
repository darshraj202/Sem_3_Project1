// Budget tracker functionality

export class BudgetTracker {
    constructor() {
        this.budgets = this._loadBudgets();
    }

    _loadBudgets() {
        try {
            const data = localStorage.getItem('scg_budgets');
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading budgets:', error);
            return [];
        }
    }

    _saveBudgets() {
        try {
            localStorage.setItem('scg_budgets', JSON.stringify(this.budgets));
        } catch (error) {
            console.error('Error saving budgets:', error);
        }
    }

    createBudget(userId, itineraryId, totalBudget) {
        const budget = {
            id: Date.now().toString(),
            userId,
            itineraryId,
            totalBudget,
            expenses: [],
            createdAt: new Date().toISOString()
        };

        this.budgets.push(budget);
        this._saveBudgets();
        return budget;
    }

    addExpense(budgetId, expense) {
        const budget = this.budgets.find(b => b.id === budgetId);
        if (!budget) return null;

        budget.expenses.push({
            id: Date.now().toString(),
            category: expense.category,
            amount: expense.amount,
            description: expense.description,
            date: new Date().toISOString()
        });

        this._saveBudgets();
        return budget;
    }

    getBudget(budgetId) {
        return this.budgets.find(b => b.id === budgetId) || null;
    }

    getUserBudgets(userId) {
        return this.budgets.filter(b => b.userId === userId);
    }

    calculateTotalExpenses(budgetId) {
        const budget = this.getBudget(budgetId);
        if (!budget) return 0;

        return budget.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    }

    getRemainingBudget(budgetId) {
        const budget = this.getBudget(budgetId);
        if (!budget) return 0;

        const totalExpenses = this.calculateTotalExpenses(budgetId);
        return budget.totalBudget - totalExpenses;
    }

    getExpensesByCategory(budgetId) {
        const budget = this.getBudget(budgetId);
        if (!budget) return {};

        const byCategory = {};
        budget.expenses.forEach(exp => {
            if (!byCategory[exp.category]) {
                byCategory[exp.category] = 0;
            }
            byCategory[exp.category] += exp.amount;
        });

        return byCategory;
    }

    deleteBudget(budgetId) {
        const index = this.budgets.findIndex(b => b.id === budgetId);
        if (index === -1) return false;

        this.budgets.splice(index, 1);
        this._saveBudgets();
        return true;
    }
}

export const budgetTracker = new BudgetTracker();
