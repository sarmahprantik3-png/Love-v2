import { useState, useEffect } from "react";
import { ManDoodle, WomanDoodle, Phone, Flower, FloatingHeart } from "@/components/anniversary/characters";
import { motion, AnimatePresence } from "framer-motion";

type Stage = "initial" | "ringing" | "answered" | "woman_talks" | "man_talks" | "both_smile" | "flowers" | "message";

export default function AnniversaryScene() {
  const [stage, setStage] = useState<Stage>("initial");

  useEffect(() => {
    // Animation Timeline
    const timeline: { t: number; s: Stage }[] = [
      { t: 500, s: "ringing" },
      { t: 2500, s: "answered" },
      { t: 3500, s: "woman_talks" },
      { t: 5500, s: "man_talks" },
      { t: 7500, s: "both_smile" },
      { t: 9000, s: "flowers" },
      { t: 11000, s: "message" },
    ];

    const timeouts = timeline.map(({ t, s }) => 
      setTimeout(() => setStage(s), t)
    );

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 overflow-hidden relative font-hand flex flex-col items-center justify-center p-4 selection:bg-pink-200">
      
      {/* Background Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <FloatingHeart key={i} delay={i * 0.8} x={Math.random() * 100} />
        ))}
      </div>

      {/* Main Stage */}
      <AnimatePresence mode="wait">
        {stage !== "message" ? (
          <motion.div 
            key="scene"
            className="relative w-full max-w-4xl h-[70vh] flex items-end justify-center gap-4 sm:gap-8 md:gap-32 pb-20 scale-75 sm:scale-90 md:scale-100"
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* Phone (Only visible in early stages) */}
            {(stage === "ringing" || stage === "initial") && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 sm:scale-150">
                <Phone ringing={stage === "ringing"} />
              </div>
            )}

            {/* Man Character */}
            <div className="relative z-10 scale-90 sm:scale-100">
              <ManDoodle 
                isTalking={stage === "man_talks"} 
                isSmiling={stage === "both_smile" || stage === "flowers"} 
              />
              {stage === "man_talks" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="absolute -top-20 -right-4 sm:-top-24 sm:-right-12 bg-white border-2 border-black rounded-[2rem] p-3 sm:p-4 shadow-lg min-w-[120px] sm:min-w-[140px] text-center font-bold z-20"
                >
                  <p className="text-lg sm:text-xl">Hey love! ❤️</p>
                  <div className="absolute bottom-0 left-4 w-4 h-4 bg-white border-r-2 border-b-2 border-black transform rotate-45 translate-y-1/2"></div>
                </motion.div>
              )}
            </div>

            {/* Woman Character */}
            <div className="relative z-10 scale-90 sm:scale-100">
              <WomanDoodle 
                isTalking={stage === "woman_talks"} 
                isSmiling={stage === "both_smile" || stage === "flowers"} 
              />
               {stage === "woman_talks" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="absolute -top-20 -left-4 sm:-top-24 sm:-left-12 bg-white border-2 border-black rounded-[2rem] p-3 sm:p-4 shadow-lg min-w-[120px] sm:min-w-[140px] text-center font-bold z-20"
                >
                  <p className="text-lg sm:text-xl">Hello! 💕</p>
                  <div className="absolute bottom-0 right-4 w-4 h-4 bg-white border-r-2 border-b-2 border-black transform rotate-45 translate-y-1/2"></div>
                </motion.div>
              )}
            </div>

            {/* Flowers */}
            {(stage === "flowers" || stage === "message") && (
                <div className="absolute bottom-0 left-0 right-0 h-full pointer-events-none z-0">
                    {[
                        { color: "#FF69B4", x: 5, d: 0 },
                        { color: "#FF1493", x: 15, d: 0.2 },
                        { color: "#9370DB", x: 25, d: 0.4 },
                        { color: "#87CEEB", x: 35, d: 0.6 },
                        { color: "#FF69B4", x: 50, d: 0.8 },
                        { color: "#FF1493", x: 65, d: 0.5 },
                        { color: "#9370DB", x: 75, d: 0.3 },
                        { color: "#87CEEB", x: 85, d: 0.1 },
                        { color: "#FF69B4", x: 95, d: 0.7 },
                    ].map((f, i) => (
                        <Flower key={i} color={f.color} x={f.x} delay={f.d} />
                    ))}
                </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="message"
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
            className="text-center z-10 p-6 sm:p-12 bg-white/95 backdrop-blur-sm border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-[90vw] sm:max-w-2xl mx-auto m-4"
          >
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-gradient"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% auto" }}
            >
              Happy 365 Days Together<br />My Love ❤️
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="space-y-3 sm:space-y-4"
            >
                <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                14-02-2025 - ∞
                </p>
                <p className="text-lg sm:text-xl text-gray-600 font-body max-w-md mx-auto px-2">
                    "Every moment with you is a doodle of joy in the sketchbook of my life. Here's to many more beautiful pages together."
                </p>
            </motion.div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.reload()}
                className="mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-full font-bold text-base sm:text-lg hover:bg-gray-800 transition-colors shadow-lg cursor-pointer"
            >
                Replay Our Story ↺
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rough Paper Texture Filter */}
      <svg className="invisible absolute w-0 h-0">
        <filter id="rough-paper">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise"/>
            <feDiffuseLighting in="noise" lightingColor="white" surfaceScale="2">
                <feDistantLight azimuth="45" elevation="60"/>
            </feDiffuseLighting>
        </filter>
      </svg>
    </div>
  );
}
