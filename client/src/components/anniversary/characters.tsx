import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const ManDoodle = ({ isTalking, isSmiling }: { isTalking: boolean; isSmiling: boolean }) => (
  <svg viewBox="0 0 200 300" className="w-48 h-72 md:w-64 md:h-96 drop-shadow-xl filter" style={{ filter: "url(#rough-paper)" }}>
    {/* Body */}
    <motion.path
      d="M60,180 Q50,280 60,300 M140,180 Q150,280 140,300 M60,180 L140,180 L140,300 L60,300 Z"
      fill="#4A90E2"
      stroke="black"
      strokeWidth="3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    />
    
    {/* Head */}
    <circle cx="100" cy="120" r="40" fill="white" stroke="black" strokeWidth="3" />
    
    {/* Eyes */}
    <motion.g animate={isSmiling ? { scaleY: 0.1 } : { scaleY: 1 }} style={{ transformOrigin: "100px 115px" }}>
        <circle cx="85" cy="115" r="3" fill="black" />
        <circle cx="115" cy="115" r="3" fill="black" />
    </motion.g>

    {/* Mouth */}
    <motion.path 
      d={isSmiling ? "M85,135 Q100,150 115,135" : (isTalking ? "M90,135 Q100,145 110,135" : "M90,135 Q100,138 110,135")}
      fill="transparent"
      stroke="black"
      strokeWidth="3"
      strokeLinecap="round"
      animate={isTalking ? { d: ["M90,135 Q100,145 110,135", "M90,138 Q100,128 110,138", "M90,135 Q100,145 110,135"] } : {}}
      transition={isTalking ? { repeat: Infinity, duration: 0.3 } : {}}
    />

    {/* Arms */}
    <motion.path 
      d="M60,190 Q30,220 20,200" 
      fill="transparent" 
      stroke="black" 
      strokeWidth="3" 
      strokeLinecap="round"
      animate={isTalking ? { d: "M60,190 Q30,160 40,140" } : { d: "M60,190 Q30,220 20,200" }}
    />
    <path d="M140,190 Q170,220 180,200" fill="transparent" stroke="black" strokeWidth="3" strokeLinecap="round" />
    
    {/* Legs */}
    <path d="M80,300 L80,350 M120,300 L120,350" stroke="black" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const WomanDoodle = ({ isTalking, isSmiling }: { isTalking: boolean; isSmiling: boolean }) => (
  <svg viewBox="0 0 200 300" className="w-48 h-72 md:w-64 md:h-96 drop-shadow-xl">
    {/* Dress */}
    <path d="M100,160 L50,280 Q100,300 150,280 Z" fill="#FF69B4" stroke="black" strokeWidth="3" strokeLinejoin="round" />
    
    {/* Head */}
    <circle cx="100" cy="120" r="35" fill="white" stroke="black" strokeWidth="3" />
    
    {/* Hair */}
    <path d="M65,120 Q60,80 100,80 Q140,80 135,120" fill="none" stroke="black" strokeWidth="3" />
    <path d="M65,120 Q50,150 60,160 M135,120 Q150,150 140,160" fill="none" stroke="black" strokeWidth="3" />

    {/* Eyes */}
    <motion.g animate={isSmiling ? { scaleY: 0.1 } : { scaleY: 1 }} style={{ transformOrigin: "100px 115px" }}>
        <circle cx="88" cy="115" r="3" fill="black" />
        <circle cx="112" cy="115" r="3" fill="black" />
    </motion.g>

    {/* Mouth */}
    <motion.path 
      d={isSmiling ? "M88,135 Q100,150 112,135" : (isTalking ? "M90,135 Q100,145 110,135" : "M92,135 Q100,138 108,135")}
      fill="transparent"
      stroke="black"
      strokeWidth="3"
      strokeLinecap="round"
      animate={isTalking ? { d: ["M92,135 Q100,145 108,135", "M92,138 Q100,128 108,138", "M92,135 Q100,145 108,135"] } : {}}
      transition={isTalking ? { repeat: Infinity, duration: 0.3 } : {}}
    />

    {/* Arms */}
    <path d="M70,180 Q40,210 30,190" fill="transparent" stroke="black" strokeWidth="3" strokeLinecap="round" />
    <motion.path 
      d="M130,180 Q160,210 170,190" 
      fill="transparent" 
      stroke="black" 
      strokeWidth="3" 
      strokeLinecap="round"
      animate={isTalking ? { d: "M130,180 Q160,150 150,130" } : { d: "M130,180 Q160,210 170,190" }}
    />

    {/* Legs */}
    <path d="M90,280 L90,330 M110,280 L110,330" stroke="black" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Phone = ({ ringing }: { ringing: boolean }) => (
  <motion.div
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
    animate={ringing ? { rotate: [-5, 5, -5, 5, 0], scale: [1, 1.1, 1] } : {}}
    transition={{ duration: 0.5, repeat: ringing ? Infinity : 0 }}
  >
    <svg width="60" height="100" viewBox="0 0 60 100" className="drop-shadow-lg">
        <rect x="5" y="5" width="50" height="90" rx="5" fill="#333" stroke="black" strokeWidth="2" />
        <rect x="10" y="10" width="40" height="70" fill="#fff" />
        <circle cx="30" cy="90" r="3" fill="#555" />
        {ringing && (
            <>
                <path d="M-5,20 Q-10,50 -5,80" fill="none" stroke="#FF1493" strokeWidth="2" />
                <path d="M65,20 Q70,50 65,80" fill="none" stroke="#FF1493" strokeWidth="2" />
            </>
        )}
    </svg>
  </motion.div>
);

export const Flower = ({ delay, color, x }: { delay: number; color: string; x: number }) => (
  <motion.div
    className="absolute bottom-0"
    style={{ left: `${x}%` }}
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    transition={{ delay, duration: 1, type: "spring" }}
  >
    <svg width="60" height="200" viewBox="0 0 60 200" className="overflow-visible">
      <path d="M30,200 Q30,100 30,40" stroke="#4CAF50" strokeWidth="4" fill="none" />
      <path d="M30,120 Q10,100 10,80 Q30,100 30,120" fill="#81C784" />
      <path d="M30,140 Q50,120 50,100 Q30,120 30,140" fill="#81C784" />
      <g transform="translate(30, 40)">
        <circle r="10" fill="#FFD700" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <motion.ellipse
            key={angle}
            rx="8"
            ry="20"
            fill={color}
            transform={`rotate(${angle}) translate(0, -20)`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.5, duration: 0.3 }}
          />
        ))}
      </g>
    </svg>
  </motion.div>
);

export const FloatingHeart = ({ delay, x }: { delay: number; x: number }) => (
    <motion.div
        className="absolute bottom-0 text-primary"
        style={{ left: `${x}%` }}
        initial={{ y: 0, opacity: 0, scale: 0.5 }}
        animate={{ y: -800, opacity: [0, 1, 1, 0], scale: 1.5 }}
        transition={{ 
            duration: 6, 
            delay, 
            repeat: Infinity,
            ease: "linear"
        }}
    >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
    </motion.div>
);
