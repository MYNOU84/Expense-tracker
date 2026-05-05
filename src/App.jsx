import { useExpenses } from "./hooks/useExpenses";
import Header from "./components/layout/Header";
import TabNav from "./components/layout/TabNav";
import Dashboard from "./components/dashboard/Dashboard";
import AddExpenseForm from "./components/add/AddExpenseForm";
import ExpenseList from "./components/expenses/ExpenseList";
import BudgetManager from "./components/budget/BudgetManager";

export default function App() {
  const {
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
  } = useExpenses();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-lg mx-auto px-4 py-6">
        {activeTab === "dashboard" && (
          <Dashboard
            totalSpentThisMonth={totalSpentThisMonth}
            budgetRemaining={budgetRemaining}
            budgetPercent={budgetPercent}
            spendingByCategory={spendingByCategory}
            currentMonthExpenses={currentMonthExpenses}
          />
        )}
        {activeTab === "add" && (
          <AddExpenseForm
            onAdd={addExpense}
            onSuccess={() => setActiveTab("list")}
          />
        )}
        {activeTab === "list" && (
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        )}
        {activeTab === "budget" && (
          <BudgetManager
            budget={budget}
            totalSpentThisMonth={totalSpentThisMonth}
            budgetPercent={budgetPercent}
            budgetRemaining={budgetRemaining}
            onSetBudget={setBudget}
          />
        )}
      </main>
    </div>
  );
}
