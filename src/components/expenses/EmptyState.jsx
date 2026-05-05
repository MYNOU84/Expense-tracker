export default function EmptyState({ message = "No expenses found" }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-gray-400">
      <svg className="w-12 h-12 mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 14H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v6a2 2 0 01-2 2h-4m-4 4v-4m0 4H7m6 0h4"
        />
      </svg>
      <p className="text-sm">{message}</p>
    </div>
  );
}
