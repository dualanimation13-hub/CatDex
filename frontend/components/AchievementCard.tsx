interface AchievementCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  total: number;
  unlocked: boolean;
}

export default function AchievementCard({ title, description, icon, progress, total, unlocked }: AchievementCardProps) {
  const percentage = Math.min((progress / total) * 100, 100);

  return (
    <div className={`glass p-4 rounded-xl flex items-center gap-4 transition-all ${unlocked ? "border-yellow-400 border" : "opacity-70 grayscale"}`}>
      <div className={`p-3 rounded-full ${unlocked ? "bg-yellow-400/20 text-yellow-400" : "bg-gray-700 text-gray-400"}`}>
        {icon}
      </div>
      <div className="flex-1">
        <h4 className={`font-bold ${unlocked ? "text-yellow-400" : "text-gray-300"}`}>{title}</h4>
        <p className="text-xs text-gray-400 mt-1">{description}</p>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500" style={{ width: `${percentage}%` }} />
          </div>
          <span className="text-[10px] text-gray-500 font-mono">{progress}/{total}</span>
        </div>
      </div>
    </div>
  );
}
