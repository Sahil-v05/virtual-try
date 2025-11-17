import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Confetti from 'react-confetti';
import { useAppContext } from '../context/AppContext';
import { dresses, Dress } from '../data/dresses';
import Layout from '../components/Layout';
import ProgressBar from '../components/ProgressBar';
import DressCard from '../components/DressCard';
import ConfirmationModal from '../components/ConfirmationModal';

const Selection: React.FC = () => {
  const { gender } = useParams<{ gender: 'male' | 'female' }>();
  const navigate = useNavigate();
  const { selectedDress, setSelectedDress, showConfetti, setShowConfetti } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredDresses = dresses.filter(dress => dress.category === gender);
  const steps = ['Choose Style', 'Select Outfit', 'Virtual Try-On', 'Final Result'];

  const handleDressSelect = (dress: Dress) => {
    setSelectedDress(dress);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      setIsModalOpen(true);
    }, 1500);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
    navigate('/camera');
  };

  if (!gender) {
    navigate('/');
    return null;
  }

  return (
    <Layout className="bg-gradient-to-br from-stone-900 via-slate-900 to-amber-950">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={150}
          colors={['#FFA500', '#FFD700', '#F4A460', '#CD853F']}
        />
      )}

      {/* Ancient Library Background with animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {/* Static bookshelves on sides */}
        <div className="absolute left-0 top-0 w-40 h-full">
          <svg viewBox="0 0 120 600" className="h-full w-full">
            {/* Bookshelf structure */}
            <rect x="0" y="0" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="100" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="200" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="300" width="120" height="5" fill="#5D4037"/>
            
            {/* Books on shelves */}
            <rect x="5" y="15" width="18" height="75" fill="#8B4513" opacity="0.8"/>
            <rect x="25" y="15" width="15" height="75" fill="#D2691E" opacity="0.8"/>
            <rect x="42" y="15" width="20" height="75" fill="#A0522D" opacity="0.8"/>
            <rect x="64" y="15" width="16" height="75" fill="#CD853F" opacity="0.8"/>
            <rect x="82" y="15" width="19" height="75" fill="#8B7355" opacity="0.8"/>
            
            <rect x="5" y="115" width="16" height="70" fill="#D2691E" opacity="0.8"/>
            <rect x="23" y="115" width="19" height="70" fill="#8B4513" opacity="0.8"/>
            <rect x="44" y="115" width="17" height="70" fill="#CD853F" opacity="0.8"/>
            <rect x="63" y="115" width="20" height="70" fill="#A0522D" opacity="0.8"/>
            <rect x="85" y="115" width="15" height="70" fill="#8B7355" opacity="0.8"/>

            <rect x="5" y="215" width="19" height="73" fill="#A0522D" opacity="0.8"/>
            <rect x="26" y="215" width="16" height="73" fill="#CD853F" opacity="0.8"/>
            <rect x="44" y="215" width="18" height="73" fill="#8B4513" opacity="0.8"/>
            <rect x="64" y="215" width="17" height="73" fill="#D2691E" opacity="0.8"/>
            <rect x="83" y="215" width="20" height="73" fill="#8B7355" opacity="0.8"/>
          </svg>
        </div>

        <div className="absolute right-0 top-0 w-40 h-full">
          <svg viewBox="0 0 120 600" className="h-full w-full">
            {/* Right bookshelf */}
            <rect x="0" y="0" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="100" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="200" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="300" width="120" height="5" fill="#5D4037"/>
            
            <rect x="15" y="15" width="17" height="75" fill="#CD853F" opacity="0.8"/>
            <rect x="34" y="15" width="20" height="75" fill="#8B4513" opacity="0.8"/>
            <rect x="56" y="15" width="16" height="75" fill="#D2691E" opacity="0.8"/>
            <rect x="74" y="15" width="18" height="75" fill="#A0522D" opacity="0.8"/>
            <rect x="94" y="15" width="19" height="75" fill="#8B7355" opacity="0.8"/>
            
            <rect x="15" y="115" width="19" height="70" fill="#8B7355" opacity="0.8"/>
            <rect x="36" y="115" width="16" height="70" fill="#CD853F" opacity="0.8"/>
            <rect x="54" y="115" width="18" height="70" fill="#8B4513" opacity="0.8"/>
            <rect x="74" y="115" width="17" height="70" fill="#D2691E" opacity="0.8"/>
            <rect x="93" y="115" width="20" height="70" fill="#A0522D" opacity="0.8"/>

            <rect x="15" y="215" width="18" height="73" fill="#D2691E" opacity="0.8"/>
            <rect x="35" y="215" width="17" height="73" fill="#A0522D" opacity="0.8"/>
            <rect x="54" y="215" width="19" height="73" fill="#8B7355" opacity="0.8"/>
            <rect x="75" y="215" width="16" height="73" fill="#CD853F" opacity="0.8"/>
            <rect x="93" y="215" width="20" height="73" fill="#8B4513" opacity="0.8"/>
          </svg>
        </div>
      </div>

      {/* Animated floating books */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-20"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: -50,
              rotate: Math.random() * 360
            }}
            animate={{ 
              y: typeof window !== 'undefined' ? window.innerHeight + 50 : 1000,
              rotate: Math.random() * 360 + 360
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          >
            📚
          </motion.div>
        ))}

        {/* Flickering candles */}
        <motion.div 
          className="absolute top-20 left-24 text-5xl opacity-40"
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.05, 1],
            filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          🕯️
        </motion.div>
        <motion.div 
          className="absolute top-32 right-28 text-5xl opacity-40"
          animate={{ 
            opacity: [0.35, 0.55, 0.35],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          🕯️
        </motion.div>
        <motion.div 
          className="absolute bottom-32 left-32 text-5xl opacity-35"
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          🕯️
        </motion.div>

        {/* Ancient scrolls */}
        <motion.div 
          className="absolute bottom-40 left-20 text-4xl opacity-30"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          📜
        </motion.div>
        <motion.div 
          className="absolute top-1/2 right-24 text-4xl opacity-30"
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          📜
        </motion.div>

        {/* Quills floating gently */}
        <motion.div 
          className="absolute top-1/3 left-16 text-3xl opacity-25"
          animate={{ y: [-3, 3, -3], rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          🪶
        </motion.div>
        <motion.div 
          className="absolute bottom-1/3 right-20 text-3xl opacity-25"
          animate={{ y: [3, -3, 3], rotate: [5, -5, 5] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          🪶
        </motion.div>

        {/* Old lanterns */}
        <motion.div 
          className="absolute top-1/4 right-16 text-3xl opacity-30"
          animate={{ 
            opacity: [0.25, 0.4, 0.25],
            y: [-1, 1, -1]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          🏮
        </motion.div>
      </div>

      <div className="min-h-screen py-8 px-4 relative z-10">
        {/* Header with magical border */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-6 relative">
            <Link
              to="/"
              className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors group"
              aria-label="Go back to home"
            >
              <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-serif">Back to Library</span>
            </Link>
            <div className="text-right">
              <div className="flex items-center justify-end space-x-2 mb-2">
                <svg width="30" height="35" viewBox="0 0 30 35">
                  <rect x="3" y="3" width="10" height="28" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.5"/>
                  <rect x="13" y="3" width="8" height="28" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.5"/>
                  <rect x="21" y="3" width="6" height="28" fill="#5D4037" stroke="#4E342E" strokeWidth="0.5"/>
                </svg>
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200">
                  {gender === 'male' ? 'Gentlemen\'s Archive' : 'Ladies\' Collection'}
                </h1>
                <svg width="30" height="30" viewBox="0 0 30 30">
                  <path d="M15 3 L17 12 L25 10 L18 16 L27 20 L18 21 L20 28 L15 22 L10 28 L12 21 L3 20 L12 16 L5 10 L13 12 Z" fill="#FFD700" opacity="0.8"/>
                  <circle cx="15" cy="16" r="2" fill="#FFF8DC"/>
                </svg>
              </div>
              <p className="text-amber-200 font-serif italic">Choose your enchanted ensemble</p>
            </div>
          </div>

          {/* Decorative line */}
          <div className="h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent mb-6"></div>

          <ProgressBar currentStep={1} totalSteps={4} steps={steps} />
        </div>

        {/* Dress Grid with book shelf aesthetic */}
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {filteredDresses.map((dress, index) => (
              <motion.div
                key={dress.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <DressCard dress={dress} onSelect={handleDressSelect} />
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredDresses.length === 0 && (
            <motion.div
              className="text-center py-16 bg-gradient-to-br from-amber-900/20 to-stone-900/20 rounded-3xl border border-amber-600/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex justify-center mb-4">
                <svg width="80" height="90" viewBox="0 0 80 90">
                  <rect x="10" y="10" width="20" height="70" fill="#6D4C41" stroke="#5D4037" strokeWidth="1"/>
                  <rect x="30" y="10" width="20" height="70" fill="#8D6E63" stroke="#5D4037" strokeWidth="1"/>
                  <rect x="50" y="10" width="20" height="70" fill="#5D4037" stroke="#4E342E" strokeWidth="1"/>
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold text-amber-300 mb-2">
                More Tales Arriving Soon!
              </h3>
              <p className="text-amber-200 font-serif">
                Additional {gender} attire will grace our shelves shortly.
              </p>
            </motion.div>
          )}
        </div>

        {/* Selected Dress Action */}
        {selectedDress && !isModalOpen && (
          <motion.div
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
          >
            <motion.button
              onClick={() => setIsModalOpen(true)}
              className="relative bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-600 text-stone-900 px-8 py-4 rounded-full font-bold text-lg shadow-2xl border-2 border-yellow-400 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              <span className="relative font-serif">Continue with {selectedDress.name} ✨</span>
            </motion.button>
          </motion.div>
        )}
      </div>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
      />
    </Layout>
  );
};

export default Selection;
