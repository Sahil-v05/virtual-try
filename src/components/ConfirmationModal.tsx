import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const { selectedDress } = useAppContext();

  if (!selectedDress) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
              <div className="relative bg-gradient-to-r from-diwali-gold to-festival-amber p-6">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-diwali-maroon hover:text-diwali-red transition-colors"
                  aria-label="Close modal"
                >
                  <X size={24} />
                </button>
                <div className="text-center">
                  <Sparkles className="mx-auto mb-2 text-diwali-maroon" size={32} />
                  <h2 className="text-2xl font-dancing font-bold text-diwali-maroon">
                    Perfect Choice!
                  </h2>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-center mb-6">
                  <img
                    src={selectedDress.imageUrl}
                    alt={selectedDress.name}
                    className="w-32 h-40 object-cover rounded-lg mx-auto mb-4 shadow-md"
                  />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {selectedDress.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {selectedDress.description}
                  </p>
                  <p className="text-xl font-bold text-diwali-red">
                    {selectedDress.price}
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-diwali-gold/10 to-festival-amber/10 p-4 rounded-lg mb-6">
                  <p className="text-center text-diwali-maroon font-festive">
                    🪔 Get ready to shine like a diya! ✨
                  </p>
                </div>
                
                <div className="flex space-x-3">
                  <motion.button
                    onClick={onClose}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Change
                  </motion.button>
                  <motion.button
                    onClick={onConfirm}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-diwali-gold to-festival-amber text-diwali-maroon rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all animate-pulse-glow"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Let's Try On! 🎉
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmationModal;