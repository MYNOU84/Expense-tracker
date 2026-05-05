import { useState, useEffect } from "react";
import { formatCurrency } from "../../utils/storage";
import BudgetProgressBar from "./BudgetProgressBar";

export default function BudgetManager({
  budget,
  totalSpentThisMonth,
  budgetPercent,
  budgetRemaining,
  onSetBudget,
}) {
  const [inputValue, setInputValue] = useState(
    budget ? String(budget.monthlyLimit) : ""
  );
  const [editing, setEditing] = useState(!budget);
  const [error, setError] = useState("");

  useEffect(() => {
    if (budget) setInputValue(String(budget.monthlyLimit));
  }, [budget]);

  function handleSubmit(e) {
    e.preventDefault();
    const val = parseFloat(inputValue);
    if (!inputValue || isNaN(val) || val <= 0) {
      setError("Please enter a valid positive amount.");
      return;
    }
    if (val > 1_000_000) {
      setError("Budget limit is too large.");
      return;
    }
    setError("");
    onSetBudget({ monthlyLimit: val });
    setEditing(false);
  }

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Monthly Budget</h2>
            <p className="text-xs text-gray-400 mt-0.5">{currentMonth}</p>
          </div>
          {budget && !editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-sm text-violet-600 hover:text-violet-700 font-medium"
            >
              Edit
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Monthly budget limit (د.إ)
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="e.g. 2000"
                className={`w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent ${
                  error ? "border-red-400 bg-red-50" : "border-gray-300"
                }`}
                autoFocus
              />
              {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2.5 rounded-lg transition text-sm"
              >
                {budget ? "Update Budget" : "Set Budget"}
              </button>
              {budget && (
                <button
                  type="button"
                  onClick={() => { setEditing(false); setError(""); }}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        ) : budget ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Limit</p>
                <p className="text-lg font-bold text-gray-900">
                  {formatCurrency(budget.monthlyLimit)}
                </p>
              </div>
              <div
                className={`rounded-xl p-3 ${
                  budgetPercent !== null && budgetPercent >= 90
                    ? "bg-red-50"
                    : budgetPercent !== null && budgetPercent >= 75
                    ? "bg-orange-50"
                    : "bg-emerald-50"
                }`}
              >
                <p className="text-xs text-gray-500 mb-1">Remaining</p>
                <p
                  className={`text-lg font-bold ${
                    budgetPercent !== null && budgetPercent >= 90
                      ? "text-red-600"
                      : budgetPercent !== null && budgetPercent >= 75
                      ? "text-orange-500"
                      : "text-emerald-600"
                  }`}
                >
                  {budgetRemaining !== null
                    ? formatCurrency(Math.max(budgetRemaining, 0))
                    : "—"}
                </p>
              </div>
            </div>
            {budgetPercent !== null && (
              <BudgetProgressBar
                percent={budgetPercent}
                spent={totalSpentThisMonth}
                limit={budget.monthlyLimit}
              />
            )}
          </div>
        ) : null}
      </div>

      {!budget && !editing && (
        <div className="bg-violet-50 border border-violet-200 rounded-2xl p-5 text-center">
          <p className="text-sm text-violet-700">
            No budget set yet. Set a monthly limit to track your spending.
          </p>
        </div>
      )}
    </div>
  );
}
