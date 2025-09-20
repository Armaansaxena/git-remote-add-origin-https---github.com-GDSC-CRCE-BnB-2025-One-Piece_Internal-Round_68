import { Activity } from "lucide-react";

export default function OrbWithParticles({ isConnected, isListening, onClick, scale = 1 }) {
  return (
    <div 
      className="relative mb-8 cursor-pointer group"
      onClick={onClick}
      style={{ transform: `scale(${scale})` }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 blur-xl opacity-30 animate-pulse" 
           style={{ width: "200px", height: "200px", margin: "-25px" }} />
      
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-400 opacity-80" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-500" />
          <Activity className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-white animate-pulse" />
        </div>
      </div>
    </div>
  );
}