"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CatCard from "@/components/CatCard";
import LoadingOverlay from "@/components/LoadingOverlay";
import { motion } from "framer-motion";
import { CatData } from "../../types";

export default function CollectionPage() {
  const [cats, setCats] = useState<CatData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCats() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/cats`);
        if (response.ok) {
          const data = await response.json();
          setCats(data);
        }
      } catch (err) {
        console.error("Failed to fetch collection", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCats();
  }, []);

  if (loading) return <LoadingOverlay message="Loading Collection..." />;

  return (
    <div className="p-4 md:p-8 pt-6 pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Your Collection</h1>
        <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
          {cats.length} Cats
        </span>
      </div>

      {cats.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">Your collection is empty.</p>
          <Link href="/camera" className="text-blue-400 hover:underline font-medium">
            Go catch some cats!
          </Link>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {cats.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/collection/${cat.id}`}>
                <CatCard cat={cat} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
