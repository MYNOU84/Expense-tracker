import { useState } from "react";
import { CATEGORY_COLORS } from "../../constants/categories";
import { formatCurrency, formatDate } from "../../utils/storage";

export default function ExpenseItem({ expense, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const color = CATEGORY_COLORS[expense.category] || "#6b7280";

  return (
    <li className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-3 flex items-center gap-3">
      {/* Category dot */}
      <div
        className="w-3 h-3 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{expense.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{formatDate(expense.date)}</p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-sm font-semibold text-gray-900">
          {formatCurrency(expense.amount)}
        </span>
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: color }}
        >
          {expense.category}
        </span>

        {confirmDelete ? (
          <div className="flex items-center gap-1">
            <button
              onClick={() => onDelete(expense.id)}
              className="text-xs text-white bg-red-500 hover:bg-red-600 px-2 py-1 rounded-md transition"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded-md border border-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="text-gray-300 hover:text-red-400 transition"
            aria-label="Delete expense"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        )}
      </div>
    </li>
  );
}
