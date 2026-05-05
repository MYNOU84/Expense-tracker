import { useState, useEffect, useMemo } from "react";
import { loadExpenses, saveExpenses, loadBudget, saveBudget } from "../utils/storage";
import { CATEGORY_COLORS } from "../constants/categories";

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => loadExpenses());
  const [budget, setBudgetState] = useState(() => loadBudget());
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    if (budget !== null) saveBudget(budget);
  }, [budget]);

  function addExpense(formData) {
    const expense = { id: generateId(), ...formData };
    setExpenses((prev) => [expense, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function setBudget({ monthlyLimit }) {
    setBudgetState({ monthlyLimit, month: getCurrentMonth() });
  }

  const currentMonth = getCurrentMonth();

  const currentMonthExpenses = useMemo(
    () => expenses.filter((e) => e.date.startsWith(currentMonth)),
    [expenses, currentMonth]
  );

  const totalSpentThisMonth = useMemo(
    () => currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    [currentMonthExpenses]
  );

  const spendingByCategory = useMemo(() => {
    const totals = {};
    currentMonthExpenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return Object.entries(totals)
      .filter(([, total]) => total > 0)
      .map(([category, total]) => ({
        category,
        total,
        color: CATEGORY_COLORS[category] || "#6b7280",
      }));
  }, [currentMonthExpenses]);

  const budgetRemaining = budget
    ? budget.monthlyLimit - totalSpentThisMonth
    : null;

  const budgetPercent =
    budget && budget.monthlyLimit > 0
      ? (totalSpentThisMonth / budget.monthlyLimit) * 100
      : null;

  return {
    expenses,
    budget,
    activeTab,
    setActiveTab,
    addExpense,
    deleteExpense,
    setBudget,
    currentMonthExpenses,
    totalSpentThisMonth,
    spendingByCategory,
    budgetRemaining,
    budgetPercent,
  };
}
