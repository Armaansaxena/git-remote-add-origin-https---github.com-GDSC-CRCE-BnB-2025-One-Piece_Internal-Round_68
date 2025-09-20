import { useState, useEffect } from "react";
import { Mic, Activity, LayoutDashboard } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [orbScale, setOrbScale] = useState(1);
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setIsConnected(true), 2000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrbScale((prev) => (prev === 1 ? 1.03 : 1));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const createParticle = (e) => {
    const rect = e.target.getBoundingClientRect();
    const particles = [];
    
    // Create multiple particles
    for (let i = 0; i < 10; i++) {
      const randomX = (Math.random() - 0.5) * 100;
      const randomY = (Math.random() - 0.5) * 100;
      particles.push({
        id: Date.now() + i,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        randomX,
        randomY
      });
    }
    
    setParticles(prev => [...prev, ...particles]);
    setTimeout(() => {
      setParticles([]);
    }, 1000);
  };

  

  const handleVoiceClick = (e) => {
    createParticle(e);
    setIsListening(!isListening);
    setTimeout(() => setIsListening(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <header className="absolute top-6 left-6 right-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Activity className="w-6 h-6 text-emerald-400" />
          <h1 className="text-lg font-bold text-white">Aarogya Sahayak</h1>
        </div>
        {isConnected && (
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
        )}
      </header>

      <main className="flex flex-col items-center justify-center min-h-screen">
        <div
          className="relative mb-8 cursor-pointer group"
          onClick={handleVoiceClick}
          style={{ transform: `scale(${orbScale})` }}
        >
          {/* Outer Glow */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 blur-xl opacity-30 animate-pulse"
            style={{ width: "200px", height: "200px", margin: "-25px" }}
          />

          {/* Main Orb */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
              <Activity className="w-6 h-6 text-white animate-pulse" />
            </div>
          </div>

          {/* Updated Particles */}
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-2 h-2 rounded-full bg-gray-400/80 shadow-[0_0_10px_2px_rgba(156,163,175,0.3)] transition-all duration-1000 ease-out"
              style={{
                left: particle.x,
                top: particle.y,
                transform: `translate(${particle.randomX}px, ${particle.randomY}px)`,
                opacity: 0,
              }}
            />
          ))}
        </div>

        {isConnected ? (
          <button
            onClick={handleVoiceClick}
            className="mt-8 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-full transition-colors duration-200 flex items-center gap-2"
          >
            <Mic className={`w-5 h-5 ${isListening ? "animate-pulse" : ""}`} />
            {isListening ? "LISTENING..." : "CLICK TO TALK"}
          </button>
        ) : (
          <div className="mt-8 text-gray-400">Connecting...</div>
        )}
      </main>
    </div>
  );
}
