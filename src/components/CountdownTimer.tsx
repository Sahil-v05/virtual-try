import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  seconds: number;
  onComplete: () => void;
  isActive: boolean;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ seconds, onComplete, isActive }) => {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(seconds);
      return;
    }

    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [timeLeft, isActive, onComplete, seconds]);

  if (!isActive) return null;

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (timeLeft / seconds) * circumference;

  return (
    <motion.div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="text-center">
        <motion.div 
          className="relative mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <svg
            className="w-32 h-32 transform -rotate-90"
            viewBox="0 0 144 144"
          >
            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="rgba(255, 215, 0, 0.2)"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="72"
              cy="72"
              r={radius}
              stroke="#FFD700"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear drop-shadow-lg"
              style={{ filter: 'drop-shadow(0 0 10px #FFD700)' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span 
              className="text-6xl font-bold text-diwali-gold font-festive"
              key={timeLeft}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {timeLeft}
            </motion.span>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl font-dancing font-bold text-diwali-gold mb-4">
            Get Ready! ✨
          </h2>
          <p className="text-lg text-white font-festive mb-2">
            Stand straight and pose festively!
          </p>
          <div className="flex justify-center space-x-2 text-2xl">
            {[...Array(3)].map((_, i) => (
              <span 
                key={i}
                className="animate-sparkle"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                🪔
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CountdownTimer;