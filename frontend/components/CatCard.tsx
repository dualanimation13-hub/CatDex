import Image from "next/image";
import { motion } from "framer-motion";
import StatBar from "./StatBar";

interface CatCardProps {
  cat: {
    id: string;
    name: string;
    rarity: string;
    hp: number;
    speed: number;
    intelligence: number;
    charisma: number;
    energy: number;
    ability: string;
    description: string;
    image_path: string;
  };
  onClick?: () => void;
}

const rarityColors: Record<string, string> = {
  Common: "bg-gray-400 border-gray-400",
  Rare: "bg-blue-400 border-blue-400",
  Epic: "bg-purple-400 border-purple-400",
  Legendary: "bg-yellow-400 border-yellow-400",
  Mythic: "bg-red-500 border-red-500 text-white",
};

export default function CatCard({ cat, onClick }: CatCardProps) {
  const rarityStyle = rarityColors[cat.rarity] || rarityColors.Common;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`glass rounded-xl overflow-hidden cursor-pointer flex flex-col border-2 ${rarityStyle.split(" ")[1]} relative shadow-lg`}
    >
      <div className="relative w-full h-48 bg-slate-800">
        {/* We use an img tag instead of next/image here to handle relative backend paths seamlessly,
            but in a real scenario we might configure next/image domains */}
        <img
          src={cat.image_path.startsWith("http") ? cat.image_path : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}${cat.image_path}`}
          alt={cat.name}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded-md ${rarityStyle.split(" ")[0]} text-black`}>
          {cat.rarity}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-white mb-1">{cat.name}</h3>
        <p className="text-xs text-blue-300 mb-3 italic">{cat.ability}</p>

        <div className="space-y-1 mb-4">
          <StatBar label="HP" value={cat.hp} color="bg-green-500" />
          <StatBar label="Speed" value={cat.speed} color="bg-yellow-500" />
          <StatBar label="Intell." value={cat.intelligence} color="bg-blue-500" />
          <StatBar label="Charisma" value={cat.charisma} color="bg-pink-500" />
          <StatBar label="Energy" value={cat.energy} color="bg-orange-500" />
        </div>

        <p className="text-xs text-gray-400 mt-auto line-clamp-2">{cat.description}</p>
      </div>
    </motion.div>
  );
}
