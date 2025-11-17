import React from 'react';

interface DiyaLoaderProps {
  text?: string;
}

const DiyaLoader: React.FC<DiyaLoaderProps> = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="animate-diya-flicker text-6xl">
          🪔
        </div>
        <div className="absolute inset-0 animate-pulse-glow rounded-full" />
      </div>
      <p className="text-diwali-gold font-festive text-lg animate-pulse">
        {text}
      </p>
    </div>
  );
};

export default DiyaLoader;