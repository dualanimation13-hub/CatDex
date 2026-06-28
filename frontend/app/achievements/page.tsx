"use client";

import { useState, useEffect } from "react";
import AchievementCard from "@/components/AchievementCard";
import { Award, Camera, Sparkles, Trophy } from "lucide-react";

export default function AchievementsPage() {
  const [stats, setStats] = useState({ total_cats: 0, rarities: {} as Record<string, number> });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/stats`);
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        console.error("Failed to fetch stats", e);
      }
    }
    fetchStats();
  }, []);

  const legendaryCount = stats.rarities["Legendary"] || 0;
  const mythicCount = stats.rarities["Mythic"] || 0;

  const achievements = [
    {
      title: "First Catch",
      description: "Catch your first cat.",
      icon: <Camera size={24} />,
      progress: Math.min(stats.total_cats, 1),
      total: 1,
    },
    {
      title: "Crazy Cat Person",
      description: "Catch 10 cats.",
      icon: <Trophy size={24} />,
      progress: Math.min(stats.total_cats, 10),
      total: 10,
    },
    {
      title: "Legendary Hunter",
      description: "Catch a Legendary cat.",
      icon: <Sparkles size={24} />,
      progress: Math.min(legendaryCount, 1),
      total: 1,
    },
    {
      title: "Mythic Finder",
      description: "Catch a Mythic cat.",
      icon: <Award size={24} />,
      progress: Math.min(mythicCount, 1),
      total: 1,
    },
  ];

  return (
    <div className="p-4 md:p-8 pt-6 pb-24 md:pb-8 max-w-3xl mx-auto w-full">
      <h1 className="text-3xl font-bold text-white mb-8">Achievements</h1>

      <div className="flex flex-col gap-4">
        {achievements.map((ach) => (
          <AchievementCard
            key={ach.title}
            title={ach.title}
            description={ach.description}
            icon={ach.icon}
            progress={ach.progress}
            total={ach.total}
            unlocked={ach.progress >= ach.total}
          />
        ))}
      </div>
    </div>
  );
}
