interface StatBarProps {
  label: string;
  value: number;
  color: string;
}

export default function StatBar({ label, value, color }: StatBarProps) {
  // Assuming max stat value is 100
  const percentage = Math.min(Math.max(value, 0), 100);

  return (
    <div className="flex items-center text-xs my-1">
      <span className="w-20 font-medium text-gray-300 capitalize">{label}</span>
      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden mx-2">
        <div
          className={`h-full ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-8 text-right text-gray-400">{value}</span>
    </div>
  );
}
