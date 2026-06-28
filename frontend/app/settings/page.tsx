"use client";

import { Info } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-8 pt-6 pb-24 md:pb-8 max-w-2xl mx-auto w-full">
      <h1 className="text-3xl font-bold text-white mb-8">Settings & Info</h1>

      <div className="space-y-6">
        <section className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Info className="text-blue-400" /> About CatDex
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            CatDex is an open-source collectible game inspired by Pokémon GO. Instead of virtual monsters, you collect real cats using your camera and AI!
          </p>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Powered by Next.js, FastAPI, LocateAnything-3B, and Mistral API.
          </p>
          <a
            href="https://github.com/yourusername/catdex"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-medium text-sm border border-slate-600"
          >
            View Source Code
          </a>
        </section>

        <section className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4">API Configuration</h2>
          <p className="text-sm text-gray-400 mb-2">Backend URL:</p>
          <code className="block p-3 bg-black/50 rounded-lg text-green-400 text-xs font-mono">
            http://localhost:8000
          </code>
          <p className="text-xs text-gray-500 mt-2">
            Configured via environment variables in production.
          </p>
        </section>
      </div>
    </div>
  );
}
