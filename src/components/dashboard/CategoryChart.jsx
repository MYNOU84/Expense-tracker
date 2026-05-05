import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "../../utils/storage";
import EmptyState from "../expenses/EmptyState";

function CustomTooltip({ active, payload, total }) {
  if (active && payload && payload.length) {
    const { category, total: catTotal, color } = payload[0].payload;
    const pct = total > 0 ? ((catTotal / total) * 100).toFixed(1) : 0;
    return (
      <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-3 py-2 text-sm">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
          <span className="font-medium text-gray-900">{category}</span>
        </div>
        <p className="text-gray-600">
          {formatCurrency(catTotal)} <span className="text-gray-400">({pct}%)</span>
        </p>
      </div>
    );
  }
  return null;
}

export default function CategoryChart({ spendingByCategory }) {
  if (spendingByCategory.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-50">
          <h3 className="text-sm font-semibold text-gray-900">Spending by category</h3>
        </div>
        <EmptyState message="Add expenses to see your spending breakdown" />
      </div>
    );
  }

  const total = spendingByCategory.reduce((s, d) => s + d.total, 0);

  const renderLegend = (props) => {
    const { payload } = props;
    return (
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
        {payload.map((entry) => (
          <li key={entry.value} className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.value}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Spending by category</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={spendingByCategory}
            dataKey="total"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
          >
            {spendingByCategory.map((entry) => (
              <Cell key={entry.category} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip total={total} />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
