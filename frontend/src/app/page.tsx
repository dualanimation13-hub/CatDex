import { Camera, Map, Grid } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col h-full grow pb-20 p-6">
      <header className="flex justify-between items-center py-4 mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          CatGo
        </h1>
        <div className="w-10 h-10 rounded-full glass flex items-center justify-center border-white/20 shadow-lg">
          <span className="text-xl">🐱</span>
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-slate-200">
            Welcome to CatGo!
          </h2>
          <p className="text-slate-400 text-sm max-w-[250px] mx-auto">
            Ready to capture some cats? Walk around and find them!
          </p>
        </div>

        <button className="w-48 h-48 rounded-full glass-card flex flex-col items-center justify-center space-y-4 hover:scale-105 active:scale-95 transition-all bg-gradient-to-b from-indigo-500/20 to-purple-500/20 border-t-white/30 border-l-white/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
          <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
            <Camera className="w-12 h-12 text-indigo-300" />
          </div>
          <span className="font-semibold text-indigo-200 tracking-wide">
            Capture
          </span>
        </button>
      </section>

      {/* Placeholder Collection */}
      <section className="mt-12 glass-card">
        <h3 className="font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Grid className="w-5 h-5 text-purple-400" />
          Recent Catches
        </h3>
        <div className="text-center py-8 text-slate-500 text-sm">
          No cats caught yet. Start exploring!
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass rounded-t-3xl p-4 px-8 border-b-0 border-t-white/20">
        <ul className="flex justify-between items-center">
          <li>
            <button className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-indigo-400 transition-colors">
              <Grid className="w-6 h-6" />
              <span className="text-xs font-medium">Collection</span>
            </button>
          </li>
          <li>
            <button className="flex flex-col items-center gap-1 p-4 -mt-8 rounded-full glass bg-gradient-to-tr from-indigo-500/40 to-purple-500/40 border-white/40 shadow-xl hover:scale-110 active:scale-95 transition-all">
              <Camera className="w-8 h-8 text-white" />
            </button>
          </li>
          <li>
            <button className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-indigo-400 transition-colors">
              <Map className="w-6 h-6" />
              <span className="text-xs font-medium">Map</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}