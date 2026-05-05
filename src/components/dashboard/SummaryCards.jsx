import { formatCurrency } from "../../utils/storage";

export default function SummaryCards({
  totalSpentThisMonth,
  budgetRemaining,
  budgetPercent,
  expenseCount,
}) {
  const remainingColor =
    budgetPercent === null
      ? "text-gray-400"
      : budgetPercent >= 90
      ? "text-red-600"
      : budgetPercent >= 75
      ? "text-orange-500"
      : "text-emerald-600";

  const remainingBg =
    budgetPercent === null
      ? "bg-gray-50"
      : budgetPercent >= 90
      ? "bg-red-50"
      : budgetPercent >= 75
      ? "bg-orange-50"
      : "bg-emerald-50";

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">
        {currentMonth}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {/* Spent */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs text-gray-500 mb-1">Total spent</p>
          <p className="text-2xl font-bold text-gray-900 leading-none">
            {formatCurrency(totalSpentThisMonth)}
          </p>
          <p className="text-xs text-gray-400 mt-1">{expenseCount} transaction{expenseCount !== 1 ? "s" : ""}</p>
        </div>

        {/* Remaining */}
        <div className={`rounded-2xl border shadow-sm p-4 ${remainingBg} border-transparent`}>
          <p className="text-xs text-gray-500 mb-1">Budget left</p>
          {budgetRemaining !== null ? (
            <>
              <p className={`text-2xl font-bold leading-none ${remainingColor}`}>
                {formatCurrency(Math.max(budgetRemaining, 0))}
              </p>
              {budgetPercent !== null && (
                <p className="text-xs text-gray-400 mt-1">{Math.round(budgetPercent)}% used</p>
              )}
            </>
          ) : (
            <>
              <p className="text-lg font-semibold text-gray-300 leading-none">—</p>
              <p className="text-xs text-gray-400 mt-1">No budget set</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
