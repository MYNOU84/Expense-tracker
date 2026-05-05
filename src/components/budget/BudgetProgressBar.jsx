import { formatCurrency } from "../../utils/storage";

export default function BudgetProgressBar({ percent, spent, limit }) {
  const capped = Math.min(percent, 100);
  const isOver = percent > 100;
  const isWarning = percent >= 90;
  const isCaution = percent >= 75;

  const barColor = isOver || isWarning
    ? "bg-red-500"
    : isCaution
    ? "bg-orange-400"
    : "bg-emerald-500";

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{formatCurrency(spent)} spent</span>
        <span>{formatCurrency(limit)} budget</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${capped}%` }}
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">{Math.round(percent)}% used</span>
        {isOver && (
          <span className="text-xs font-semibold text-red-500">
            Over by {formatCurrency(spent - limit)}!
          </span>
        )}
      </div>
      {isOver && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-600 font-medium mt-1">
          You are over budget by {formatCurrency(spent - limit)}. Consider reviewing your spending.
        </div>
      )}
    </div>
  );
}
