import React, { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Share2, RotateCcw } from 'lucide-react';
import Confetti from 'react-confetti';
import html2canvas from 'html2canvas';
import { useAppContext } from '../context/AppContext';
import Layout from '../components/Layout';
import ProgressBar from '../components/ProgressBar';

const Result: React.FC = () => {
  const navigate = useNavigate();
  const { selectedDress, capturedPhoto, setShowConfetti, showConfetti } = useAppContext();
  const resultRef = useRef<HTMLDivElement>(null);

  const steps = ['Choose Style', 'Select Outfit', 'Virtual Try-On', 'Final Result'];

  useEffect(() => {
    if (!selectedDress || !capturedPhoto) {
      navigate('/');
      return;
    }

    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);

    const printTimer = setTimeout(() => {
      if (window.confirm('Would you like to print your magical transformation?')) {
        window.print();
      }
    }, 5000);

    return () => clearTimeout(printTimer);
  }, [selectedDress, capturedPhoto, navigate, setShowConfetti]);

  const handleDownload = async () => {
    if (resultRef.current) {
      try {
        const canvas = await html2canvas(resultRef.current, {
          backgroundColor: '#1a1a1a',
          scale: 2,
          logging: false,
        });
        
        const link = document.createElement('a');
        link.download = `literary-wardrobe-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error downloading image:', error);
        alert('Error downloading image. Please try again.');
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Literary Wardrobe Transformation',
          text: `Behold my magical transformation in ${selectedDress?.name}! ✨📚`,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied to clipboard!');
      });
    }
  };

  if (!selectedDress || !capturedPhoto) {
    return null;
  }

  return (
    <Layout className="bg-gradient-to-br from-amber-950 via-stone-900 to-slate-950">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={300}
          colors={['#FFA500', '#FFD700', '#F4A460', '#CD853F', '#DEB887']}
          gravity={0.1}
        />
      )}

      {/* Ancient Library Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {/* Decorative bookshelves */}
        <div className="absolute left-0 top-0 w-40 h-full">
          <svg viewBox="0 0 120 600" className="h-full w-full">
            <rect x="0" y="0" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="100" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="200" width="120" height="5" fill="#5D4037"/>
            
            <rect x="5" y="15" width="18" height="75" fill="#8B4513" opacity="0.8"/>
            <rect x="25" y="15" width="15" height="75" fill="#D2691E" opacity="0.8"/>
            <rect x="42" y="15" width="20" height="75" fill="#A0522D" opacity="0.8"/>
            <rect x="64" y="15" width="16" height="75" fill="#CD853F" opacity="0.8"/>
            <rect x="82" y="15" width="19" height="75" fill="#8B7355" opacity="0.8"/>
            
            <rect x="5" y="115" width="16" height="70" fill="#D2691E" opacity="0.8"/>
            <rect x="23" y="115" width="19" height="70" fill="#8B4513" opacity="0.8"/>
            <rect x="44" y="115" width="17" height="70" fill="#CD853F" opacity="0.8"/>
            <rect x="63" y="115" width="20" height="70" fill="#A0522D" opacity="0.8"/>
          </svg>
        </div>

        <div className="absolute right-0 top-0 w-40 h-full">
          <svg viewBox="0 0 120 600" className="h-full w-full">
            <rect x="0" y="0" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="100" width="120" height="5" fill="#5D4037"/>
            <rect x="0" y="200" width="120" height="5" fill="#5D4037"/>
            
            <rect x="15" y="15" width="17" height="75" fill="#CD853F" opacity="0.8"/>
            <rect x="34" y="15" width="20" height="75" fill="#8B4513" opacity="0.8"/>
            <rect x="56" y="15" width="16" height="75" fill="#D2691E" opacity="0.8"/>
            <rect x="74" y="15" width="18" height="75" fill="#A0522D" opacity="0.8"/>
            <rect x="94" y="15" width="19" height="75" fill="#8B7355" opacity="0.8"/>
            
            <rect x="15" y="115" width="19" height="70" fill="#8B7355" opacity="0.8"/>
            <rect x="36" y="115" width="16" height="70" fill="#CD853F" opacity="0.8"/>
            <rect x="54" y="115" width="18" height="70" fill="#8B4513" opacity="0.8"/>
          </svg>
        </div>
      </div>

      <div className="min-h-screen py-8 px-4 relative z-10">
        {/* Floating magical elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(8)].map((_, i) => {
            const items = [
              <svg width="30" height="30" viewBox="0 0 30 30">
                <path d="M15 2 L17 11 L26 9 L18 15 L27 20 L18 21 L20 28 L15 22 L10 28 L12 21 L3 20 L12 15 L4 9 L13 11 Z" fill="#FFD700" opacity="0.9"/>
              </svg>,
              <svg width="40" height="45" viewBox="0 0 40 45">
                <path d="M5 10 Q5 5 10 5 L20 5 Q25 5 25 10 L25 37 Q25 40 20 40 L10 40 Q5 40 5 37 Z" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.6"/>
                <rect x="8" y="12" width="14" height="23" fill="#F5E6D3" opacity="0.75"/>
              </svg>,
              <svg width="30" height="42" viewBox="0 0 30 42">
                <path d="M15 3 Q13 13 12 23 Q11 30 10 40" stroke="#8B7355" strokeWidth="1.3" fill="none"/>
                <path d="M15 3 Q11 8 8 15 L12 23 Z" fill="#D4A574" opacity="0.7"/>
              </svg>,
              <svg width="28" height="38" viewBox="0 0 28 38">
                <rect x="8" y="5" width="6" height="25" fill="#F5E6D3" stroke="#D4B896" strokeWidth="0.7"/>
                <ellipse cx="11" cy="2" rx="4" ry="3" fill="#FFD700" opacity="0.7"/>
              </svg>
            ];
            
            return (
              <motion.div
                key={i}
                className="absolute"
                initial={{ 
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                }}
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5
                }}
              >
                {items[i % items.length]}
              </motion.div>
            );
          })}
        </div>

        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/camera"
              className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors group"
              aria-label="Go back to camera"
            >
              <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-serif">Capture Again</span>
            </Link>
            <div className="text-right">
              <div className="flex items-center justify-end space-x-2">
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <path d="M14 2 L16 10 L24 8 L17 14 L25 18 L17 19 L19 26 L14 20 L9 26 L11 19 L3 18 L11 14 L4 8 L12 10 Z" fill="#FFD700" opacity="0.9"/>
                  <circle cx="14" cy="14" r="2" fill="#FFF8DC"/>
                </svg>
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200">
                  Your Magical Transformation
                </h1>
                <svg width="40" height="48" viewBox="0 0 40 48">
                  <path d="M5 10 Q5 5 10 5 L20 5 Q25 5 25 10 L25 40 Q25 45 20 45 L10 45 Q5 45 5 40 Z" fill="#6D4C41" stroke="#5D4037"/>
                  <path d="M35 10 Q35 5 30 5 L25 5 L25 45 L30 45 Q35 45 35 40 Z" fill="#8D6E63" stroke="#5D4037"/>
                  <rect x="8" y="12" width="14" height="28" fill="#F5E6D3" opacity="0.8"/>
                  <rect x="27" y="12" width="6" height="28" fill="#F5E6D3" opacity="0.8"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent mb-6"></div>

          <ProgressBar currentStep={3} totalSteps={4} steps={steps} />
        </div>

        {/* Result Display */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            ref={resultRef}
            className="relative bg-gradient-to-br from-amber-900/20 via-stone-900/40 to-slate-900/20 rounded-3xl p-8 border-4 border-amber-600/40 shadow-2xl backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {/* Decorative corner elements */}
            <div className="absolute -top-4 -left-4 animate-pulse">
              <svg width="35" height="50" viewBox="0 0 35 50">
                <rect x="12" y="10" width="10" height="30" fill="#F5E6D3" stroke="#D4B896" strokeWidth="1"/>
                <ellipse cx="17" cy="5" rx="5" ry="5" fill="#FFD700" opacity="0.7"/>
                <path d="M15 8 Q17 6 19 8" stroke="#FFA500" strokeWidth="1.5" fill="none"/>
              </svg>
            </div>
            <div className="absolute -top-4 -right-4 animate-pulse" style={{ animationDelay: '0.5s' }}>
              <svg width="45" height="50" viewBox="0 0 45 50">
                <path d="M5 10 Q5 5 10 5 L25 5 Q30 5 30 10 L30 40 Q30 45 25 45 L10 45 Q5 45 5 40 Z" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.8"/>
                <rect x="8" y="12" width="19" height="28" fill="#F5E6D3" opacity="0.7"/>
                <line x1="10" y1="16" x2="24" y2="16" stroke="#8B7355" strokeWidth="0.4" opacity="0.5"/>
                <line x1="10" y1="20" x2="24" y2="20" stroke="#8B7355" strokeWidth="0.4" opacity="0.5"/>
              </svg>
            </div>
            <div className="absolute -bottom-4 -left-4 animate-pulse" style={{ animationDelay: '1s' }}>
              <svg width="35" height="35" viewBox="0 0 35 35">
                <path d="M17.5 3 L19.5 13 L29 11 L21 18 L31 23 L21 24 L23 33 L17.5 26 L12 33 L14 24 L4 23 L14 18 L6 11 L15.5 13 Z" fill="#FFD700" opacity="0.85"/>
                <circle cx="17.5" cy="18" r="2.5" fill="#FFF8DC"/>
              </svg>
            </div>
            <div className="absolute -bottom-4 -right-4 animate-pulse" style={{ animationDelay: '1.5s' }}>
              <svg width="38" height="50" viewBox="0 0 38 50">
                <path d="M19 5 Q17 15 16 25 Q15 35 14 45" stroke="#8B7355" strokeWidth="1.5" fill="none"/>
                <path d="M19 5 Q14 10 11 18 L16 25 Z" fill="#D4A574" opacity="0.7"/>
                <path d="M19 5 Q24 10 27 18 L22 25 Z" fill="#C19A6B" opacity="0.7"/>
                <path d="M16 25 Q13 35 12 45 L14 45 Q15 35 16 25 Z" fill="#D4A574" opacity="0.6"/>
              </svg>
            </div>

            {/* Main Content */}
            <div className="text-center mb-8">
              <motion.h2
                className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                A Vision of Literary Elegance! ✨
              </motion.h2>
              <motion.p
                className="text-xl text-amber-200 font-serif mb-6 italic"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Your transformation is complete
              </motion.p>
            </div>

            {/* Virtual Try-On Result */}
            <motion.div
              className="relative max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-500/50">
                <img
                  src={capturedPhoto}
                  alt="Your magical transformation"
                  className="w-full h-auto"
                />

                {/* Magical overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent mix-blend-overlay pointer-events-none" />
                
                {/* Dress info overlay with book style */}
                <div className="absolute bottom-4 right-4 bg-gradient-to-br from-amber-900/90 to-stone-900/90 backdrop-blur-md rounded-lg p-3 border-2 border-amber-500/50 shadow-xl">
                  <img
                    src={selectedDress.imageUrl}
                    alt={selectedDress.name}
                    className="w-20 h-24 object-cover rounded-md mb-2 border border-amber-400/30"
                  />
                  <p className="text-xs text-amber-300 font-semibold text-center font-serif">
                    {selectedDress.name}
                  </p>
                  <p className="text-xs text-yellow-400 text-center font-serif">
                    {selectedDress.price}
                  </p>
                </div>

                {/* Magical corner sparkles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 left-2">
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <path d="M10 2 L11 8 L17 7 L12 11 L18 14 L12 14.5 L13 19 L10 15 L7 19 L8 14.5 L2 14 L8 11 L3 7 L9 8 Z" fill="#FFD700" opacity="0.9"/>
                    </svg>
                  </div>
                  <div className="absolute top-2 right-2" style={{ animationDelay: '0.3s' }}>
                    <svg width="22" height="22" viewBox="0 0 22 22">
                      <path d="M11 2 L12 9 L19 8 L13 12 L20 15 L13 15.5 L14 20 L11 16 L8 20 L9 15.5 L2 15 L9 12 L3 8 L10 9 Z" fill="#FFD700" opacity="0.9"/>
                      <circle cx="11" cy="12" r="1.5" fill="#FFF8DC"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 left-2" style={{ animationDelay: '0.6s' }}>
                    <svg width="28" height="32" viewBox="0 0 28 32">
                      <rect x="5" y="3" width="7" height="25" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.5"/>
                      <rect x="12" y="3" width="6" height="25" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.5"/>
                      <rect x="18" y="3" width="5" height="25" fill="#5D4037" stroke="#4E342E" strokeWidth="0.5"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 right-2" style={{ animationDelay: '0.9s' }}>
                    <svg width="25" height="35" viewBox="0 0 25 35">
                      <path d="M12.5 3 Q11 11 10 18 Q9 25 8 32" stroke="#8B7355" strokeWidth="1" fill="none"/>
                      <path d="M12.5 3 Q9 7 7 13 L10 18 Z" fill="#D4A574" opacity="0.6"/>
                      <path d="M12.5 3 Q16 7 18 13 L15 18 Z" fill="#C19A6B" opacity="0.6"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-amber-500/20 blur-xl -z-10 animate-pulse" />
            </motion.div>

            {/* Dress Details with book page aesthetic */}
            <motion.div
              className="bg-gradient-to-br from-amber-900/30 via-stone-900/40 to-slate-900/30 backdrop-blur-md rounded-xl p-6 border-2 border-amber-600/30 mb-8 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-2xl font-serif font-bold text-amber-300 mb-2">
                {selectedDress.name}
              </h3>
              <p className="text-amber-200 font-serif mb-2 italic">
                {selectedDress.description}
              </p>
              <p className="text-xl font-bold text-yellow-400 font-serif">
                {selectedDress.price}
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              <motion.button
                onClick={handleDownload}
                className="flex items-center space-x-2 bg-gradient-to-r from-amber-600 to-yellow-600 text-stone-900 px-6 py-3 rounded-full font-semibold shadow-lg border-2 border-yellow-400 font-serif"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Download your transformation"
              >
                <Download size={20} />
                <span>Save Portrait</span>
              </motion.button>

              <motion.button
                onClick={handleShare}
                className="flex items-center space-x-2 bg-gradient-to-r from-slate-700 to-stone-800 text-amber-300 px-6 py-3 rounded-full font-semibold shadow-lg border-2 border-amber-600/50 font-serif hover:border-amber-500"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Share your transformation"
              >
                <Share2 size={20} />
                <span>Share Tale</span>
              </motion.button>

              <motion.button
                onClick={() => navigate('/camera')}
                className="flex items-center space-x-2 bg-gradient-to-r from-stone-700 to-slate-800 text-amber-300 px-6 py-3 rounded-full font-semibold shadow-lg border-2 border-amber-600/50 font-serif hover:border-amber-500"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Try another outfit"
              >
                <RotateCcw size={20} />
                <span>New Chapter</span>
              </motion.button>
            </motion.div>

            {/* Magical Message */}
            <motion.div
              className="text-center mt-8 p-6 bg-gradient-to-r from-amber-900/40 via-stone-900/50 to-amber-900/40 rounded-xl border-2 border-amber-600/40 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <p className="text-lg font-serif italic text-amber-300 mb-3">
                "In the pages of fashion, every thread tells a story. May your tale be woven with elegance and grace."
              </p>
              <div className="flex justify-center space-x-2">
                {[0, 1, 2, 3, 4].map((index) => (
                  <motion.div
                    key={index}
                    className="inline-block"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0] 
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: index * 0.2,
                      ease: "easeInOut"
                    }}
                  >
                    {index === 0 && (
                      <svg width="28" height="34" viewBox="0 0 28 34">
                        <rect x="4" y="3" width="8" height="28" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.5"/>
                        <rect x="12" y="3" width="7" height="28" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.5"/>
                        <rect x="19" y="3" width="5" height="28" fill="#5D4037" stroke="#4E342E" strokeWidth="0.5"/>
                      </svg>
                    )}
                    {index === 1 && (
                      <svg width="28" height="28" viewBox="0 0 28 28">
                        <path d="M14 2 L16 10 L24 8 L17 14 L25 18 L17 19 L19 26 L14 20 L9 26 L11 19 L3 18 L11 14 L4 8 L12 10 Z" fill="#FFD700" opacity="0.9"/>
                        <circle cx="14" cy="14" r="2" fill="#FFF8DC"/>
                      </svg>
                    )}
                    {index === 2 && (
                      <svg width="28" height="35" viewBox="0 0 28 35">
                        <path d="M14 3 Q12 11 11 19 Q10 26 9 33" stroke="#8B7355" strokeWidth="1.2" fill="none"/>
                        <path d="M14 3 Q10 7 8 13 L11 19 Z" fill="#D4A574" opacity="0.7"/>
                        <path d="M14 3 Q18 7 20 13 L17 19 Z" fill="#C19A6B" opacity="0.7"/>
                      </svg>
                    )}
                    {index === 3 && (
                      <svg width="26" height="35" viewBox="0 0 26 35">
                        <rect x="6" y="5" width="7" height="22" fill="#F5E6D3" stroke="#D4B896" strokeWidth="0.8"/>
                        <ellipse cx="9.5" cy="2" rx="3" ry="2.5" fill="#FFD700" opacity="0.7"/>
                        <path d="M8 5 Q9.5 3.5 11 5" stroke="#FFA500" strokeWidth="1.2" fill="none"/>
                        <ellipse cx="9.5" cy="28" rx="3.5" ry="2" fill="#D4B896"/>
                      </svg>
                    )}
                    {index === 4 && (
                      <svg width="38" height="35" viewBox="0 0 38 35">
                        <path d="M5 10 Q5 5 10 5 L20 5 Q23 5 23 10 L23 27 Q23 30 20 30 L10 30 Q5 30 5 27 Z" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.7"/>
                        <path d="M33 10 Q33 5 28 5 L23 5 L23 30 L28 30 Q33 30 33 27 Z" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.7"/>
                        <rect x="7" y="10" width="14" height="18" fill="#F5E6D3" opacity="0.75"/>
                        <rect x="25" y="10" width="6" height="18" fill="#F5E6D3" opacity="0.75"/>
                      </svg>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom decorative elements */}
        <motion.div
          className="flex justify-center space-x-8 mt-12 opacity-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2 }}
        >
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
                ease: "easeInOut"
              }}
            >
              {index === 0 && (
                <svg width="40" height="50" viewBox="0 0 40 50">
                  <rect x="6" y="5" width="10" height="38" fill="#6D4C41" stroke="#5D4037" strokeWidth="0.7"/>
                  <rect x="16" y="5" width="9" height="38" fill="#8D6E63" stroke="#5D4037" strokeWidth="0.7"/>
                  <rect x="25" y="5" width="9" height="38" fill="#5D4037" stroke="#4E342E" strokeWidth="0.7"/>
                </svg>
              )}
              {index === 1 && (
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="15" fill="#8B7355" opacity="0.3"/>
                  <rect x="12" y="10" width="16" height="20" fill="#C19A6B" stroke="#8B7355" strokeWidth="1"/>
                  <circle cx="20" cy="8" r="3" fill="#D4A574"/>
                </svg>
              )}
              {index === 2 && (
                <svg width="35" height="50" viewBox="0 0 35 50">
                  <path d="M17.5 5 Q15 15 14 25 Q13 35 12 45" stroke="#8B7355" strokeWidth="1.5" fill="none"/>
                  <path d="M17.5 5 Q12 10 9 18 L14 25 Z" fill="#D4A574" opacity="0.6"/>
                  <path d="M17.5 5 Q23 10 26 18 L21 25 Z" fill="#C19A6B" opacity="0.6"/>
                  <path d="M14 25 Q11 35 10 45 L12 45 Q13 35 14 25 Z" fill="#D4A574" opacity="0.7"/>
                </svg>
              )}
              {index === 3 && (
                <svg width="35" height="35" viewBox="0 0 35 35">
                  <rect x="5" y="5" width="25" height="25" fill="none" stroke="#C19A6B" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="17.5" r="7" fill="#D4A574" opacity="0.5"/>
                  <path d="M17.5 10.5 L19.5 15 L24.5 15.5 L20.5 19.5 L21.5 24.5 L17.5 22 L13.5 24.5 L14.5 19.5 L10.5 15.5 L15.5 15 Z" fill="#8B7355"/>
                </svg>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Result;