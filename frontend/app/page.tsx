"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Camera, Library } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [stats, setStats] = useState({ total_cats: 0 });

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

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 pt-16 md:pt-8 text-center space-y-12">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          CatDex
        </h1>
        <p className="text-lg text-gray-400 max-w-md">
          Catch real cats, generate epic cards, and build your ultimate feline collection.
        </p>
      </motion.div>

      <div className="flex gap-6 flex-col w-full max-w-xs">
        <Link href="/camera" className="w-full">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl font-bold shadow-lg shadow-blue-500/30 transition-colors"
          >
            <Camera size={24} />
            <span>Catch a Cat</span>
          </motion.div>
        </Link>

        <Link href="/collection" className="w-full">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 glass hover:bg-slate-800 text-white p-4 rounded-2xl font-bold transition-colors"
          >
            <Library size={24} />
            <span>View Collection</span>
          </motion.div>
        </Link>
      </div>

      <div className="glass px-8 py-4 rounded-2xl text-sm">
        <span className="text-gray-400">Total Cats Caught:</span>{" "}
        <span className="text-2xl font-bold text-blue-400 ml-2">{stats.total_cats}</span>
      </div>
    </div>
  );
}
