import SummaryCards from "./SummaryCards";
import CategoryChart from "./CategoryChart";

export default function Dashboard({
  totalSpentThisMonth,
  budgetRemaining,
  budgetPercent,
  spendingByCategory,
  currentMonthExpenses,
}) {
  return (
    <div className="space-y-4">
      <SummaryCards
        totalSpentThisMonth={totalSpentThisMonth}
        budgetRemaining={budgetRemaining}
        budgetPercent={budgetPercent}
        expenseCount={currentMonthExpenses.length}
      />
      <CategoryChart spendingByCategory={spendingByCategory} />
    </div>
  );
}
