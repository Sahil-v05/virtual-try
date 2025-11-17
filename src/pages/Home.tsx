import * as React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Users, Heart } from 'lucide-react';
import Confetti from 'react-confetti';
import { useAppContext } from '../context/AppContext';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { setSelectedGender, showConfetti, setShowConfetti } = useAppContext();

  const handleGenderSelect = (gender: 'male' | 'female') => {
    setSelectedGender(gender);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      navigate(`/selection/${gender}`);
    }, 2000);
  };

  return (
    <Layout className="bg-gradient-to-br from-amber-950 via-stone-900 to-slate-950">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={200}
          colors={['#FFA500', '#FFD700', '#F4A460', '#CD853F', '#8B4513']}
        />
      )}

      {/* Ancient Library Background with Books */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated floating realistic books */}
        {[...Array(12)].map((_, i) => {
          const bookColors = ['#5D4037', '#6D4C41', '#8D6E63', '#4E342E', '#795548', '#3E2723'];
          const color = bookColors[i % bookColors.length];
          return (
            <motion.div
              key={i}
              className="absolute opacity-20"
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
              <div 
                className="relative"
                style={{
                  width: '40px',
                  height: '55px',
                  background: `linear-gradient(to right, ${color}, ${color}dd)`,
                  border: `1px solid ${color}`,
                  borderRadius: '2px',
                  boxShadow: `inset 2px 0 4px rgba(0,0,0,0.3), 2px 2px 8px rgba(0,0,0,0.5)`,
                }}
              >
                <div style={{
                  position: 'absolute',
                  left: '3px',
                  top: '8px',
                  bottom: '8px',
                  width: '2px',
                  background: 'rgba(0,0,0,0.2)'
                }}></div>
                <div style={{
                  position: 'absolute',
                  left: '8px',
                  right: '8px',
                  top: '50%',
                  height: '1px',
                  background: 'rgba(139, 115, 85, 0.3)',
                  transform: 'translateY(-50%)'
                }}></div>
              </div>
            </motion.div>
          );
        })}

        {/* Ancient bookshelf with realistic old books - Left Side */}
        <div className="absolute left-0 top-0 w-48 h-full opacity-30">
          <div className="relative w-full h-full" style={{
            background: 'linear-gradient(to right, rgba(44, 31, 22, 0.8), transparent)',
          }}>
            {/* Shelf 1 */}
            <div className="absolute top-20 left-4 flex items-end space-x-1">
              <div className="w-5 h-28" style={{ background: 'linear-gradient(to bottom, #5D4037, #3E2723)', border: '1px solid #6D4C41', transform: 'rotate(-1deg)' }}></div>
              <div className="w-6 h-32" style={{ background: 'linear-gradient(to bottom, #6D4C41, #4E342E)', border: '1px solid #5D4037', transform: 'rotate(2deg)' }}></div>
              <div className="w-5 h-24" style={{ background: 'linear-gradient(to bottom, #8D6E63, #5D4037)', border: '1px solid #6D4C41', transform: 'rotate(-2deg)' }}></div>
              <div className="w-7 h-30" style={{ background: 'linear-gradient(to bottom, #4E342E, #3E2723)', border: '1px solid #5D4037', transform: 'rotate(1deg)' }}></div>
              <div className="w-4 h-26" style={{ background: 'linear-gradient(to bottom, #795548, #5D4037)', border: '1px solid #6D4C41' }}></div>
              <div className="w-6 h-28" style={{ background: 'linear-gradient(to bottom, #6D4C41, #4E342E)', border: '1px solid #5D4037', transform: 'rotate(-1deg)' }}></div>
            </div>

            {/* Shelf 2 */}
            <div className="absolute top-64 left-4 flex items-end space-x-1">
              <div className="w-6 h-30" style={{ background: 'linear-gradient(to bottom, #8D6E63, #6D4C41)', border: '1px solid #5D4037', transform: 'rotate(1deg)' }}></div>
              <div className="w-5 h-26" style={{ background: 'linear-gradient(to bottom, #5D4037, #4E342E)', border: '1px solid #6D4C41', transform: 'rotate(-2deg)' }}></div>
              <div className="w-7 h-32" style={{ background: 'linear-gradient(to bottom, #4E342E, #3E2723)', border: '1px solid #5D4037' }}></div>
              <div className="w-4 h-24" style={{ background: 'linear-gradient(to bottom, #795548, #6D4C41)', border: '1px solid #5D4037', transform: 'rotate(2deg)' }}></div>
              <div className="w-6 h-28" style={{ background: 'linear-gradient(to bottom, #6D4C41, #5D4037)', border: '1px solid #4E342E', transform: 'rotate(-1deg)' }}></div>
              <div className="w-5 h-30" style={{ background: 'linear-gradient(to bottom, #8D6E63, #5D4037)', border: '1px solid #6D4C41' }}></div>
            </div>
          </div>
        </div>

        {/* Ancient bookshelf - Right Side */}
        <div className="absolute right-0 top-0 w-48 h-full opacity-30">
          <div className="relative w-full h-full" style={{
            background: 'linear-gradient(to left, rgba(44, 31, 22, 0.8), transparent)',
          }}>
            {/* Shelf 1 */}
            <div className="absolute top-32 right-4 flex items-end space-x-1">
              <div className="w-6 h-28" style={{ background: 'linear-gradient(to bottom, #6D4C41, #4E342E)', border: '1px solid #5D4037', transform: 'rotate(-1deg)' }}></div>
              <div className="w-5 h-32" style={{ background: 'linear-gradient(to bottom, #5D4037, #3E2723)', border: '1px solid #6D4C41', transform: 'rotate(2deg)' }}></div>
              <div className="w-7 h-26" style={{ background: 'linear-gradient(to bottom, #8D6E63, #6D4C41)', border: '1px solid #5D4037' }}></div>
              <div className="w-4 h-30" style={{ background: 'linear-gradient(to bottom, #4E342E, #3E2723)', border: '1px solid #5D4037', transform: 'rotate(-2deg)' }}></div>
              <div className="w-6 h-24" style={{ background: 'linear-gradient(to bottom, #795548, #5D4037)', border: '1px solid #6D4C41', transform: 'rotate(1deg)' }}></div>
            </div>

            {/* Shelf 2 */}
            <div className="absolute top-72 right-4 flex items-end space-x-1">
              <div className="w-5 h-30" style={{ background: 'linear-gradient(to bottom, #6D4C41, #5D4037)', border: '1px solid #4E342E)', transform: 'rotate(2deg)' }}></div>
              <div className="w-6 h-26" style={{ background: 'linear-gradient(to bottom, #5D4037, #4E342E)', border: '1px solid #6D4C41)', transform: 'rotate(-1deg)' }}></div>
              <div className="w-7 h-32" style={{ background: 'linear-gradient(to bottom, #8D6E63, #6D4C41)', border: '1px solid #5D4037' }}></div>
              <div className="w-4 h-28" style={{ background: 'linear-gradient(to bottom, #4E342E, #3E2723)', border: '1px solid #5D4037', transform: 'rotate(1deg)' }}></div>
              <div className="w-6 h-24" style={{ background: 'linear-gradient(to bottom, #795548, #6D4C41)', border: '1px solid #5D4037', transform: 'rotate(-2deg)' }}></div>
            </div>
          </div>
        </div>

        {/* Ancient papyrus/manuscript fragments floating */}
        <motion.div 
          className="absolute top-1/4 left-1/4 opacity-20"
          animate={{ 
            y: [0, -10, 0],
            rotate: [-2, 2, -2],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-32 h-24 rounded-sm shadow-lg" style={{
            background: 'linear-gradient(135deg, #D4A574 0%, #C19A6B 50%, #B8956A 100%)',
            border: '2px solid #8B7355',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
          }}>
            <div className="w-full h-full p-2 text-xs leading-tight" style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(139, 115, 85, 0.1) 4px, rgba(139, 115, 85, 0.1) 5px)',
              color: '#5D4037',
              fontFamily: 'serif'
            }}>
              ════════<br/>
              ═══════<br/>
              ════════
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-1/3 right-1/4 opacity-20"
          animate={{ 
            y: [0, 10, 0],
            rotate: [2, -2, 2],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="w-28 h-20 rounded-sm shadow-lg" style={{
            background: 'linear-gradient(135deg, #E4C9A0 0%, #D4A574 50%, #C19A6B 100%)',
            border: '2px solid #8B7355',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
          }}>
            <div className="w-full h-full p-2 text-xs leading-tight" style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(139, 115, 85, 0.1) 4px, rgba(139, 115, 85, 0.1) 5px)',
              color: '#5D4037',
              fontFamily: 'serif'
            }}>
              ═══════<br/>
              ════════<br/>
              ═══════
            </div>
          </div>
        </motion.div>

        {/* Ancient Egyptian-style column decorations */}
        <motion.div 
          className="absolute top-16 left-16 opacity-15"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-12 h-40" style={{
            background: 'linear-gradient(to bottom, #C19A6B 0%, #D4A574 20%, #C19A6B 40%, #D4A574 60%, #C19A6B 80%, #D4A574 100%)',
            borderRadius: '6px 6px 2px 2px',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.3)',
          }}>
            <div className="w-full h-4 bg-gradient-to-b from-amber-700 to-amber-800" style={{ borderRadius: '6px 6px 0 0' }}></div>
          </div>
        </motion.div>

        <motion.div 
          className="absolute top-24 right-20 opacity-15"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <div className="w-12 h-40" style={{
            background: 'linear-gradient(to bottom, #C19A6B 0%, #D4A574 20%, #C19A6B 40%, #D4A574 60%, #C19A6B 80%, #D4A574 100%)',
            borderRadius: '6px 6px 2px 2px',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.3)',
          }}>
            <div className="w-full h-4 bg-gradient-to-b from-amber-700 to-amber-800" style={{ borderRadius: '6px 6px 0 0' }}></div>
          </div>
        </motion.div>

        {/* Flickering realistic candles */}
        <motion.div 
          className="absolute top-20 left-24 opacity-40"
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative" style={{ width: '20px', height: '60px' }}>
            {/* Candle body */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50px',
              background: 'linear-gradient(to bottom, #F5E6D3, #E8D4B8, #D4B896)',
              borderRadius: '2px',
              boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.2), 2px 2px 8px rgba(0,0,0,0.3)'
            }}>
              {/* Wax drips */}
              <div style={{
                position: 'absolute',
                top: '5px',
                left: '2px',
                width: '3px',
                height: '15px',
                background: 'rgba(232, 212, 184, 0.8)',
                borderRadius: '0 0 2px 2px'
              }}></div>
            </div>
            {/* Flame */}
            <motion.div
              style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '12px',
                height: '18px',
                background: 'radial-gradient(ellipse at bottom, #FFD700 0%, #FFA500 40%, #FF4500 100%)',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                filter: 'blur(1px)',
              }}
              animate={{
                scale: [1, 1.1, 0.95, 1],
                y: [0, -2, 0],
              }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Inner flame glow */}
            <motion.div
              style={{
                position: 'absolute',
                top: '-8px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '8px',
                height: '14px',
                background: 'radial-gradient(ellipse at bottom, #FFFFE0 0%, #FFD700 60%, transparent 100%)',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              }}
              animate={{
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
        
        <motion.div 
          className="absolute top-32 right-28 opacity-40"
          animate={{ 
            opacity: [0.35, 0.55, 0.35],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <div className="relative" style={{ width: '20px', height: '60px' }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50px',
              background: 'linear-gradient(to bottom, #F5E6D3, #E8D4B8, #D4B896)',
              borderRadius: '2px',
              boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.2), 2px 2px 8px rgba(0,0,0,0.3)'
            }}></div>
            <motion.div
              style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '12px',
                height: '18px',
                background: 'radial-gradient(ellipse at bottom, #FFD700 0%, #FFA500 40%, #FF4500 100%)',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                filter: 'blur(1px)',
              }}
              animate={{
                scale: [1, 1.15, 0.9, 1],
                y: [0, -2, 0],
              }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-32 left-32 opacity-35"
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="relative" style={{ width: '20px', height: '60px' }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50px',
              background: 'linear-gradient(to bottom, #F5E6D3, #E8D4B8, #D4B896)',
              borderRadius: '2px',
              boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.2), 2px 2px 8px rgba(0,0,0,0.3)'
            }}></div>
            <motion.div
              style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '12px',
                height: '18px',
                background: 'radial-gradient(ellipse at bottom, #FFD700 0%, #FFA500 40%, #FF4500 100%)',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                filter: 'blur(1px)',
              }}
              animate={{
                scale: [1, 1.1, 0.95, 1],
                y: [0, -2, 0],
              }}
              transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* Ancient scrolls */}
        <motion.div 
          className="absolute bottom-40 left-20 opacity-30"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="50" height="35" viewBox="0 0 50 35">
            {/* Rolled edges */}
            <ellipse cx="5" cy="17.5" rx="5" ry="17.5" fill="#D4A574" opacity="0.9"/>
            <ellipse cx="45" cy="17.5" rx="5" ry="17.5" fill="#C19A6B" opacity="0.9"/>
            {/* Main scroll body */}
            <rect x="5" y="0" width="40" height="35" fill="#E4C9A0"/>
            {/* Texture lines */}
            <line x1="8" y1="8" x2="42" y2="8" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="12" x2="42" y2="12" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="16" x2="42" y2="16" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="20" x2="42" y2="20" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="24" x2="42" y2="24" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            {/* Ancient writing simulation */}
            <line x1="10" y1="10" x2="25" y2="10" stroke="#5D4037" strokeWidth="0.3" opacity="0.4"/>
            <line x1="10" y1="14" x2="30" y2="14" stroke="#5D4037" strokeWidth="0.3" opacity="0.4"/>
            <line x1="10" y1="18" x2="22" y2="18" stroke="#5D4037" strokeWidth="0.3" opacity="0.4"/>
          </svg>
        </motion.div>

        <motion.div 
          className="absolute top-1/2 right-24 opacity-30"
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="50" height="35" viewBox="0 0 50 35">
            <ellipse cx="5" cy="17.5" rx="5" ry="17.5" fill="#D4A574" opacity="0.9"/>
            <ellipse cx="45" cy="17.5" rx="5" ry="17.5" fill="#C19A6B" opacity="0.9"/>
            <rect x="5" y="0" width="40" height="35" fill="#E4C9A0"/>
            <line x1="8" y1="8" x2="42" y2="8" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="12" x2="42" y2="12" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="16" x2="42" y2="16" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="20" x2="42" y2="20" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="8" y1="24" x2="42" y2="24" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
            <line x1="10" y1="10" x2="28" y2="10" stroke="#5D4037" strokeWidth="0.3" opacity="0.4"/>
            <line x1="10" y1="14" x2="35" y2="14" stroke="#5D4037" strokeWidth="0.3" opacity="0.4"/>
          </svg>
        </motion.div>

        {/* Realistic quills with inkwell */}
        <motion.div 
          className="absolute top-1/3 left-16 opacity-25"
          animate={{ y: [-3, 3, -3], rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="40" height="60" viewBox="0 0 40 60">
            {/* Quill feather */}
            <path d="M20 5 Q18 15 17 25 Q16 35 15 45 Q14 52 13 58" stroke="#8B7355" strokeWidth="2" fill="none"/>
            <path d="M20 5 Q15 10 12 18 L17 25 Z" fill="#D4A574" opacity="0.6"/>
            <path d="M20 5 Q25 10 28 18 L23 25 Z" fill="#C19A6B" opacity="0.6"/>
            <path d="M17 25 Q14 35 13 45 L15 45 Q16 35 17 25 Z" fill="#D4A574" opacity="0.7"/>
            {/* Quill tip */}
            <path d="M13 58 L15 60 L13 58" stroke="#3E2723" strokeWidth="1" fill="#3E2723"/>
          </svg>
        </motion.div>

        <motion.div 
          className="absolute bottom-1/3 right-20 opacity-25"
          animate={{ y: [3, -3, 3], rotate: [5, -5, 5] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <svg width="40" height="60" viewBox="0 0 40 60">
            <path d="M20 5 Q18 15 17 25 Q16 35 15 45 Q14 52 13 58" stroke="#8B7355" strokeWidth="2" fill="none"/>
            <path d="M20 5 Q15 10 12 18 L17 25 Z" fill="#D4A574" opacity="0.6"/>
            <path d="M20 5 Q25 10 28 18 L23 25 Z" fill="#C19A6B" opacity="0.6"/>
            <path d="M17 25 Q14 35 13 45 L15 45 Q16 35 17 25 Z" fill="#D4A574" opacity="0.7"/>
            <path d="M13 58 L15 60 L13 58" stroke="#3E2723" strokeWidth="1" fill="#3E2723"/>
          </svg>
        </motion.div>

        {/* Old lanterns */}
        <motion.div 
          className="absolute top-1/4 right-16 opacity-30"
          animate={{ 
            opacity: [0.25, 0.4, 0.25],
            y: [-1, 1, -1]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="30" height="40" viewBox="0 0 30 40">
            {/* Lantern frame */}
            <rect x="8" y="5" width="14" height="28" rx="2" fill="none" stroke="#8B7355" strokeWidth="1.5"/>
            <rect x="10" y="7" width="10" height="24" fill="#FFD700" opacity="0.3"/>
            {/* Top and bottom caps */}
            <rect x="5" y="2" width="20" height="3" rx="1" fill="#5D4037"/>
            <rect x="5" y="35" width="20" height="3" rx="1" fill="#5D4037"/>
            {/* Handle */}
            <path d="M10 2 Q15 -2 20 2" stroke="#5D4037" strokeWidth="1.5" fill="none"/>
            {/* Inner glow */}
            <motion.circle
              cx="15"
              cy="19"
              r="5"
              fill="#FFA500"
              opacity="0.4"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </svg>
        </motion.div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center px-4 relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Hero Section */}
          <motion.div
            className="mb-12 relative"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          >
            {/* Magical glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 blur-3xl animate-pulse" />
            
            <div className="flex items-center justify-center mb-6 relative">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  y: [0, -10, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mr-4"
              >
                <svg width="60" height="70" viewBox="0 0 60 70">
                  {/* Open book */}
                  <path d="M5 10 Q5 5 10 5 L25 5 Q30 5 30 10 L30 60 Q30 65 25 65 L10 65 Q5 65 5 60 Z" fill="#6D4C41" stroke="#5D4037" strokeWidth="1"/>
                  <path d="M55 10 Q55 5 50 5 L35 5 Q30 5 30 10 L30 60 Q30 65 35 65 L50 65 Q55 65 55 60 Z" fill="#8D6E63" stroke="#5D4037" strokeWidth="1"/>
                  {/* Pages */}
                  <rect x="8" y="12" width="18" height="45" fill="#F5E6D3" opacity="0.8"/>
                  <rect x="34" y="12" width="18" height="45" fill="#F5E6D3" opacity="0.8"/>
                  {/* Text lines */}
                  <line x1="10" y1="18" x2="24" y2="18" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="10" y1="22" x2="24" y2="22" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="10" y1="26" x2="24" y2="26" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="36" y1="18" x2="50" y2="18" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="36" y1="22" x2="50" y2="22" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                  <line x1="36" y1="26" x2="50" y2="26" stroke="#8B7355" strokeWidth="0.5" opacity="0.5"/>
                </svg>
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200">
                Literary Wardrobe
              </h1>
              <motion.div
                animate={{ 
                  rotate: [0, -5, 5, 0],
                  y: [0, -10, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="ml-4"
              >
                <svg width="50" height="50" viewBox="0 0 50 50">
                  {/* Sparkle/Star */}
                  <path d="M25 5 L27 20 L40 15 L30 25 L45 30 L30 32 L35 45 L25 35 L15 45 L20 32 L5 30 L20 25 L10 15 L23 20 Z" fill="#FFD700" opacity="0.8"/>
                  <circle cx="25" cy="25" r="3" fill="#FFF8DC"/>
                </svg>
              </motion.div>
            </div>
            
            <motion.h2
              className="text-2xl md:text-4xl font-serif font-semibold text-amber-100 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Virtual Try-On for Literature & Arts
            </motion.h2>
            
            <motion.p
              className="text-lg md:text-xl text-amber-200/90 font-serif mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Step into the enchanting world of literature and arts. Experience the magic of traditional 
              attire with our mystical virtual try-on. ✨
            </motion.p>

            {/* Decorative divider */}
            <div className="flex justify-center items-center space-x-2 mb-8">
              <svg width="40" height="50" viewBox="0 0 40 50">
                <rect x="8" y="5" width="8" height="40" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.5"/>
                <rect x="16" y="5" width="8" height="40" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.5"/>
                <rect x="24" y="5" width="8" height="40" fill="#5D4037" stroke="#4E342E" strokeWidth="0.5"/>
              </svg>
              <span className="text-amber-400 text-2xl">✦</span>
              <svg width="35" height="35" viewBox="0 0 35 35">
                <rect x="2" y="2" width="31" height="31" fill="none" stroke="#C19A6B" strokeWidth="2"/>
                <circle cx="17.5" cy="17.5" r="8" fill="#D4A574" opacity="0.6"/>
                <path d="M17.5 9.5 L20 14 L25 15 L21 19 L22 24 L17.5 21.5 L13 24 L14 19 L10 15 L15 14 Z" fill="#8B7355"/>
              </svg>
              <span className="text-amber-400 text-2xl">✦</span>
              <svg width="30" height="40" viewBox="0 0 30 40">
                <path d="M10 5 Q5 10 5 20 Q5 30 10 35 L20 35 Q25 30 25 20 Q25 10 20 5 Z" fill="#D4A574" stroke="#8B7355" strokeWidth="1"/>
                <rect x="8" y="15" width="14" height="15" fill="#E4C9A0"/>
                <line x1="10" y1="18" x2="20" y2="18" stroke="#8B7355" strokeWidth="0.3"/>
                <line x1="10" y1="22" x2="20" y2="22" stroke="#8B7355" strokeWidth="0.3"/>
                <line x1="10" y1="26" x2="20" y2="26" stroke="#8B7355" strokeWidth="0.3"/>
              </svg>
            </div>
          </motion.div>

          {/* Gender Selection Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.button
              onClick={() => handleGenderSelect('male')}
              className="group relative bg-gradient-to-br from-slate-800 via-stone-900 to-slate-800 hover:from-slate-700 hover:via-stone-800 hover:to-slate-700 text-amber-100 px-8 py-6 rounded-2xl font-semibold text-xl shadow-2xl transition-all duration-300 border-2 border-amber-600/40 hover:border-amber-500 min-w-[240px] overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Select male attire collection"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              
              <div className="flex items-center justify-center space-x-3 relative z-10">
                <Users className="w-8 h-8 text-amber-400" />
                <span className="font-serif">Gentlemen's Collection</span>
              </div>
              
              <div className="absolute top-2 right-2 text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ✨
              </div>
              <div className="absolute bottom-2 left-2 text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                📚
              </div>
            </motion.button>

            <motion.button
              onClick={() => handleGenderSelect('female')}
              className="group relative bg-gradient-to-br from-slate-800 via-stone-900 to-slate-800 hover:from-slate-700 hover:via-stone-800 hover:to-slate-700 text-amber-100 px-8 py-6 rounded-2xl font-semibold text-xl shadow-2xl transition-all duration-300 border-2 border-amber-600/40 hover:border-amber-500 min-w-[240px] overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Select female attire collection"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              
              <div className="flex items-center justify-center space-x-3 relative z-10">
                <Heart className="w-8 h-8 text-amber-400" />
                <span className="font-serif">Ladies' Collection</span>
              </div>
              
              <div className="absolute top-2 right-2 text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ✨
              </div>
              <div className="absolute bottom-2 left-2 text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                📖
              </div>
            </motion.button>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            className="mt-12 flex justify-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            {[0, 1, 2, 3, 4].map((index) => (
              <motion.div
                key={index}
                className="inline-block"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.3,
                  ease: "easeInOut"
                }}
              >
                {index === 0 && (
                  <svg width="35" height="45" viewBox="0 0 35 45">
                    <rect x="5" y="5" width="10" height="35" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.5"/>
                    <rect x="15" y="5" width="10" height="35" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.5"/>
                    <rect x="25" y="5" width="5" height="35" fill="#5D4037" stroke="#4E342E" strokeWidth="0.5"/>
                  </svg>
                )}
                {index === 1 && (
                  <svg width="35" height="35" viewBox="0 0 35 35">
                    <path d="M17.5 5 L20 15 L30 12 L22 20 L32 25 L22 27 L25 35 L17.5 28 L10 35 L13 27 L3 25 L13 20 L5 12 L15 15 Z" fill="#FFD700" opacity="0.8"/>
                    <circle cx="17.5" cy="20" r="2" fill="#FFF8DC"/>
                  </svg>
                )}
                {index === 2 && (
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <circle cx="20" cy="20" r="15" fill="#8B7355" opacity="0.3"/>
                    <rect x="12" y="10" width="16" height="20" fill="#C19A6B" stroke="#8B7355" strokeWidth="1"/>
                    <circle cx="20" cy="8" r="3" fill="#D4A574"/>
                    <path d="M15 12 Q20 15 25 12" stroke="#8B7355" strokeWidth="0.5" fill="none"/>
                  </svg>
                )}
                {index === 3 && (
                  <svg width="35" height="45" viewBox="0 0 35 45">
                    <path d="M17.5 5 Q15 15 14 25 Q13 35 12 42" stroke="#8B7355" strokeWidth="1.5" fill="none"/>
                    <path d="M17.5 5 Q12 10 9 18 L14 25 Z" fill="#D4A574" opacity="0.6"/>
                    <path d="M17.5 5 Q23 10 26 18 L21 25 Z" fill="#C19A6B" opacity="0.6"/>
                  </svg>
                )}
                {index === 4 && (
                  <svg width="35" height="35" viewBox="0 0 35 35">
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="#C19A6B" strokeWidth="1.5"/>
                    <circle cx="17.5" cy="17.5" r="7" fill="#D4A574" opacity="0.5"/>
                    <path d="M17.5 10.5 L19.5 15 L24.5 15.5 L20.5 19.5 L21.5 24.5 L17.5 22 L13.5 24.5 L14.5 19.5 L10.5 15.5 L15.5 15 Z" fill="#8B7355"/>
                  </svg>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Magical quote */}
          <motion.div
            className="mt-12 p-6 bg-gradient-to-r from-amber-900/30 via-stone-900/50 to-amber-900/30 rounded-2xl border border-amber-600/30 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
          >
            <p className="text-lg font-serif italic text-amber-200">
              "Words are our most inexhaustible source of magic."
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="fixed top-4 left-4 opacity-30 animate-pulse pointer-events-none">
        <svg width="35" height="50" viewBox="0 0 35 50">
          <rect x="12" y="10" width="10" height="30" fill="#F5E6D3" stroke="#D4B896" strokeWidth="1"/>
          <motion.ellipse cx="17" cy="5" rx="5" ry="5" fill="#FFD700" opacity="0.6"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <path d="M15 8 Q17 6 19 8" stroke="#FFA500" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
      <div className="fixed top-4 right-4 opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}>
        <svg width="35" height="50" viewBox="0 0 35 50">
          <rect x="12" y="10" width="10" height="30" fill="#F5E6D3" stroke="#D4B896" strokeWidth="1"/>
          <motion.ellipse cx="17" cy="5" rx="5" ry="5" fill="#FFD700" opacity="0.6"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <path d="M15 8 Q17 6 19 8" stroke="#FFA500" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
      <div className="fixed bottom-4 left-4 opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}>
        <svg width="45" height="30" viewBox="0 0 45 30">
          <ellipse cx="5" cy="15" rx="5" ry="15" fill="#D4A574" opacity="0.9"/>
          <ellipse cx="40" cy="15" rx="5" ry="15" fill="#C19A6B" opacity="0.9"/>
          <rect x="5" y="0" width="35" height="30" fill="#E4C9A0"/>
          <line x1="8" y1="7" x2="37" y2="7" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
          <line x1="8" y1="11" x2="37" y2="11" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
          <line x1="8" y1="15" x2="37" y2="15" stroke="#B8956A" strokeWidth="0.5" opacity="0.6"/>
        </svg>
      </div>
      <div className="fixed bottom-4 right-4 opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '1.5s' }}>
        <svg width="35" height="50" viewBox="0 0 35 50">
          <path d="M17.5 5 Q15 15 14 25 Q13 35 12 45" stroke="#8B7355" strokeWidth="1.5" fill="none"/>
          <path d="M17.5 5 Q12 10 9 18 L14 25 Z" fill="#D4A574" opacity="0.6"/>
          <path d="M17.5 5 Q23 10 26 18 L21 25 Z" fill="#C19A6B" opacity="0.6"/>
        </svg>
      </div>
    </Layout>
  );
};

export default Home;
