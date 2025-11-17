import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Dress } from '../data/dresses';

interface DressCardProps {
  dress: Dress;
  onSelect: (dress: Dress) => void;
}

const DressCard: React.FC<DressCardProps> = ({ dress, onSelect }) => {
  const { selectedDress } = useAppContext();
  const isSelected = selectedDress?.id === dress.id;

  return (
    <motion.div
      className={`relative bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 group ${
        isSelected ? 'ring-4 ring-diwali-gold shadow-2xl scale-105' : 'hover:shadow-2xl hover:scale-105'
      }`}
      onClick={() => onSelect(dress)}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={dress.imageUrl}
          alt={dress.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      
      <div className="p-4">
        <h3 className="font-festive font-semibold text-lg text-gray-800 mb-1">
          {dress.name}
        </h3>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
          {dress.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-diwali-red">
            {dress.price}
          </span>
          <motion.button
            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
              isSelected
                ? 'bg-diwali-gold text-diwali-maroon shadow-lg'
                : 'bg-diwali-red text-white hover:bg-diwali-maroon shadow-md hover:shadow-lg'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isSelected ? 'Selected' : 'Select'}
          </motion.button>
        </div>
      </div>

      {isSelected && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-diwali-gold/20 animate-pulse-glow" />
          <div className="absolute top-2 right-2 text-2xl animate-sparkle">✨</div>
          <div className="absolute bottom-2 left-2 text-2xl animate-sparkle" style={{ animationDelay: '0.5s' }}>🌟</div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DressCard;