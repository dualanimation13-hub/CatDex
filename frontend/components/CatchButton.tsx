"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";

interface CatchButtonProps {
  onCapture: () => void;
  disabled?: boolean;
}

export default function CatchButton({ onCapture, disabled = false }: CatchButtonProps) {
  return (
    <div className="flex justify-center items-center py-6">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onCapture}
        disabled={disabled}
        className={`relative w-20 h-20 rounded-full flex items-center justify-center ${
          disabled ? "bg-gray-500" : "bg-blue-600 hover:bg-blue-500"
        } border-4 border-white shadow-lg shadow-blue-500/50 transition-colors`}
      >
        <div className="absolute inset-2 rounded-full border-2 border-white/50" />
        <Camera className="text-white w-8 h-8 z-10" />
      </motion.button>
    </div>
  );
}
