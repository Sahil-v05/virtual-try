import React, { useRef, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera as CameraIcon, RotateCcw } from 'lucide-react';
import Webcam from 'react-webcam';
import { useAppContext } from '../context/AppContext';
import Layout from '../components/Layout';
import ProgressBar from '../components/ProgressBar';
import CountdownTimer from '../components/CountdownTimer';
import DiyaLoader from '../components/DiyaLoader';

const Camera: React.FC = () => {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const { selectedDress, setCapturedPhoto } = useAppContext();
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  const steps = ['Choose Style', 'Select Outfit', 'Virtual Try-On', 'Final Result'];

  const capture = useCallback(async () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setIsProcessing(true);

        const base64Image = imageSrc.split(",")[1];

        try {
          console.log("Fetching product image:", selectedDress.imageUrl);
          const productImageResponse = await fetch(selectedDress.imageUrl, {
            mode: 'cors'
          });
          
          if (!productImageResponse.ok) {
            throw new Error(`Failed to fetch product image: ${productImageResponse.status}`);
          }
          
          const productImageBlob = await productImageResponse.blob();
          console.log("Product image blob size:", productImageBlob.size, "type:", productImageBlob.type);
          
          const productImageBase64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              if (reader.result) {
                const base64 = (reader.result as string).split(",")[1];
                console.log("Product image base64 length:", base64.length);
                resolve(base64);
              } else {
                reject(new Error("Failed to read product image"));
              }
            };
            reader.onerror = () => reject(new Error("FileReader error"));
            reader.readAsDataURL(productImageBlob);
          });

          const requestBody = {
            instances: [
              {
                personImage: {
                  image: {
                    bytesBase64Encoded: base64Image,
                  }
                },
                productImages: [
                  {
                    image: {
                      bytesBase64Encoded: productImageBase64,
                    }
                  }
                ],
              },
            ],
            parameters: {
              addWatermark: false,
              sampleCount: 1,
            },
          };
          
          console.log("Request body structure:", {
            personImageLength: base64Image.length,
            productImageLength: productImageBase64.length,
            hasPersonImage: !!base64Image,
            hasProductImage: !!productImageBase64,
          });

          const response = await fetch(
            `https://${import.meta.env.VITE_LOCATION}-aiplatform.googleapis.com/v1/projects/${import.meta.env.VITE_PROJECT_ID}/locations/${import.meta.env.VITE_LOCATION}/publishers/google/models/${import.meta.env.VITE_MODEL_ID}:predict`,
            {
              method: "POST",
              headers: {
                "Authorization": `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(requestBody),
            }
          );

          const result = await response.json();
          console.log("Vertex Response:", result);

          if (result?.predictions?.[0]?.bytesBase64Encoded) {
            const outputImage =
              "data:image/jpeg;base64," + result.predictions[0].bytesBase64Encoded;
            setCapturedPhoto(outputImage);
          } else {
            setCapturedPhoto(imageSrc);
          }

          setIsProcessing(false);
          navigate("/result");
        } catch (err) {
          console.error("Error:", err);
          setIsProcessing(false);
        }
      }
    }
  }, [navigate, selectedDress, setCapturedPhoto]);

  const startCountdown = () => {
    setIsCountdownActive(true);
  };

  const handleCountdownComplete = () => {
    setIsCountdownActive(false);
    setIsProcessing(true);
    setTimeout(capture, 2000);
  };

  const handleUserMediaError = (error: string | DOMException) => {
    console.error('Camera error:', error);
    setCameraError('Unable to access camera. Please check permissions and try again.');
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  if (!selectedDress) {
    navigate('/');
    return null;
  }

  return (
    <Layout className="bg-gradient-to-br from-stone-950 via-slate-900 to-amber-950">
      {/* Ancient Library Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {/* Left bookshelf */}
        <div className="absolute left-0 top-0 w-32 h-full">
          <svg viewBox="0 0 100 600" className="h-full w-full">
            <rect x="0" y="0" width="100" height="4" fill="#5D4037"/>
            <rect x="0" y="80" width="100" height="4" fill="#5D4037"/>
            <rect x="0" y="160" width="100" height="4" fill="#5D4037"/>
            
            <rect x="5" y="10" width="14" height="60" fill="#8B4513" opacity="0.8"/>
            <rect x="21" y="10" width="12" height="60" fill="#D2691E" opacity="0.8"/>
            <rect x="35" y="10" width="16" height="60" fill="#A0522D" opacity="0.8"/>
            <rect x="53" y="10" width="13" height="60" fill="#CD853F" opacity="0.8"/>
            <rect x="68" y="10" width="15" height="60" fill="#8B7355" opacity="0.8"/>
            
            <rect x="5" y="90" width="15" height="55" fill="#CD853F" opacity="0.8"/>
            <rect x="22" y="90" width="13" height="55" fill="#8B4513" opacity="0.8"/>
            <rect x="37" y="90" width="14" height="55" fill="#D2691E" opacity="0.8"/>
            <rect x="53" y="90" width="16" height="55" fill="#A0522D" opacity="0.8"/>
            <rect x="71" y="90" width="12" height="55" fill="#8B7355" opacity="0.8"/>
          </svg>
        </div>

        {/* Right bookshelf */}
        <div className="absolute right-0 top-0 w-32 h-full">
          <svg viewBox="0 0 100 600" className="h-full w-full">
            <rect x="0" y="0" width="100" height="4" fill="#5D4037"/>
            <rect x="0" y="80" width="100" height="4" fill="#5D4037"/>
            <rect x="0" y="160" width="100" height="4" fill="#5D4037"/>
            
            <rect x="15" y="10" width="13" height="60" fill="#A0522D" opacity="0.8"/>
            <rect x="30" y="10" width="16" height="60" fill="#8B4513" opacity="0.8"/>
            <rect x="48" y="10" width="14" height="60" fill="#CD853F" opacity="0.8"/>
            <rect x="64" y="10" width="15" height="60" fill="#D2691E" opacity="0.8"/>
            <rect x="81" y="10" width="12" height="60" fill="#8B7355" opacity="0.8"/>
            
            <rect x="15" y="90" width="14" height="55" fill="#8B7355" opacity="0.8"/>
            <rect x="31" y="90" width="16" height="55" fill="#CD853F" opacity="0.8"/>
            <rect x="49" y="90" width="13" height="55" fill="#8B4513" opacity="0.8"/>
            <rect x="64" y="90" width="15" height="55" fill="#D2691E" opacity="0.8"/>
            <rect x="81" y="90" width="12" height="55" fill="#A0522D" opacity="0.8"/>
          </svg>
        </div>
      </div>

      {/* Animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Flickering candles */}
        <motion.div 
          className="absolute top-24 left-20 text-4xl opacity-30"
          animate={{ opacity: [0.25, 0.4, 0.25], scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          🕯️
        </motion.div>
        <motion.div 
          className="absolute top-36 right-24 text-4xl opacity-30"
          animate={{ opacity: [0.3, 0.45, 0.3], scale: [1, 1.05, 1] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          🕯️
        </motion.div>

        {/* Floating books */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-15"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          >
            📚
          </motion.div>
        ))}

        {/* Scrolls */}
        <motion.div 
          className="absolute bottom-32 left-16 text-3xl opacity-25"
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          📜
        </motion.div>
        <motion.div 
          className="absolute top-1/2 right-20 text-3xl opacity-25"
          animate={{ rotate: [3, -3, 3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          📜
        </motion.div>

        {/* Quills */}
        <motion.div 
          className="absolute top-1/3 left-12 text-2xl opacity-20"
          animate={{ y: [-2, 2, -2], rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          🪶
        </motion.div>
      </div>

      <div className="min-h-screen flex flex-col relative z-10">
        {/* Header with magical theme */}
        <div className="p-4 bg-black/40 backdrop-blur-md border-b border-amber-600/30">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <Link
                to={`/selection/${selectedDress.category}`}
                className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors group"
                aria-label="Go back to selection"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-serif">Back to Collection</span>
              </Link>
              <button
                onClick={toggleCamera}
                className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors"
                aria-label="Switch camera"
              >
                <RotateCcw size={20} />
                <span className="font-serif text-sm">Switch View</span>
              </button>
            </div>
            
            <ProgressBar currentStep={2} totalSteps={4} steps={steps} />
          </div>
        </div>

        {/* Camera Section */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full">
            {cameraError ? (
              <motion.div
                className="bg-red-900/30 border border-red-600/50 rounded-xl p-8 text-center backdrop-blur-md"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-4xl mb-4">📷</div>
                <h3 className="text-xl font-bold text-red-300 mb-2 font-serif">Camera Error</h3>
                <p className="text-red-200 mb-4">{cameraError}</p>
                <motion.button
                  onClick={() => window.location.reload()}
                  className="bg-amber-600 text-stone-900 px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 transition-colors font-serif"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Retry
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-600/40 bg-black"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{
                    facingMode: facingMode,
                    width: 640,
                    height: 480
                  }}
                  onUserMediaError={handleUserMediaError}
                  className="w-full h-auto"
                  mirrored={facingMode === 'user'}
                />

                {/* Magical overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-4 border-2 border-amber-400/50 border-dashed rounded-xl flex items-center justify-center">
                    <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 text-center border border-amber-600/40">
                      <div className="mb-2">
                        <svg width="30" height="30" viewBox="0 0 30 30">
                          <path d="M15 3 L17 11 L25 9 L18 15 L26 19 L18 20 L20 27 L15 21 L10 27 L12 20 L4 19 L12 15 L5 9 L13 11 Z" fill="#FFD700" opacity="0.9"/>
                          <circle cx="15" cy="15" r="2" fill="#FFF8DC"/>
                        </svg>
                      </div>
                      <p className="text-amber-300 font-serif text-sm">
                        Prepare for your magical transformation
                      </p>
                    </div>
                  </div>
                  
                  {/* Corner magical elements */}
                  <div className="absolute top-2 left-2 opacity-70">
                    <svg width="25" height="35" viewBox="0 0 25 35">
                      <rect x="8" y="5" width="8" height="22" fill="#F5E6D3" stroke="#D4B896" strokeWidth="0.8"/>
                      <ellipse cx="12" cy="2" rx="3" ry="3" fill="#FFD700" opacity="0.7"/>
                    </svg>
                  </div>
                  <div className="absolute top-2 right-2 opacity-70" style={{ animationDelay: '0.5s' }}>
                    <svg width="40" height="45" viewBox="0 0 40 45">
                      <path d="M5 10 Q5 5 10 5 L18 5 Q20 5 20 10 L20 35 Q20 38 18 38 L10 38 Q5 38 5 35 Z" fill="#6D4C41"/>
                      <rect x="7" y="10" width="11" height="25" fill="#F5E6D3" opacity="0.7"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 left-2 opacity-70" style={{ animationDelay: '1s' }}>
                    <svg width="28" height="28" viewBox="0 0 28 28">
                      <path d="M14 3 L16 11 L24 9 L17 15 L25 19 L17 20 L19 27 L14 21 L9 27 L11 20 L3 19 L11 15 L4 9 L12 11 Z" fill="#FFD700" opacity="0.8"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 right-2 opacity-70" style={{ animationDelay: '1.5s' }}>
                    <svg width="30" height="40" viewBox="0 0 30 40">
                      <path d="M15 3 Q13 13 12 23 Q11 30 10 38" stroke="#8B7355" strokeWidth="1.2" fill="none"/>
                      <path d="M15 3 Q11 8 8 15 L12 22 Z" fill="#D4A574" opacity="0.6"/>
                    </svg>
                  </div>
                </div>

                {/* Selected Dress Preview with book-style frame */}
                <div className="absolute top-4 right-4 bg-gradient-to-br from-amber-900/80 to-stone-900/80 backdrop-blur-sm rounded-lg p-3 border-2 border-amber-600/50">
                  <img
                    src={selectedDress.imageUrl}
                    alt={selectedDress.name}
                    className="w-16 h-20 object-cover rounded-md mb-2 border border-amber-500/30"
                  />
                  <p className="text-xs text-amber-300 font-semibold text-center font-serif">
                    {selectedDress.name}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Controls */}
        {!cameraError && (
          <div className="p-6 bg-black/40 backdrop-blur-md border-t border-amber-600/30">
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-2xl font-serif font-bold text-amber-300 mb-2">
                  Ready for Your Magical Transformation?
                </h2>
                <p className="text-amber-200 font-serif mb-4">
                  Position yourself within the enchanted frame
                </p>
              </motion.div>

              <motion.button
                onClick={startCountdown}
                disabled={isCountdownActive || isProcessing}
                className="relative bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-600 text-stone-900 px-8 py-4 rounded-full font-bold text-xl shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-yellow-400 overflow-hidden"
                whileHover={{ scale: isCountdownActive || isProcessing ? 1 : 1.05 }}
                whileTap={{ scale: isCountdownActive || isProcessing ? 1 : 0.95 }}
                aria-label="Start photo capture countdown"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                <div className="flex items-center justify-center space-x-3 relative z-10">
                  <CameraIcon size={24} />
                  <span className="font-serif">
                    {isProcessing ? 'Weaving Magic...' : isCountdownActive ? 'Prepare Yourself!' : 'Capture Moment'}
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        )}
      </div>

      {/* Countdown Overlay */}
      <CountdownTimer
        seconds={5}
        onComplete={handleCountdownComplete}
        isActive={isCountdownActive}
      />

      {/* Processing Overlay */}
      {isProcessing && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <DiyaLoader text="Conjuring your magical ensemble..." />
        </motion.div>
      )}
    </Layout>
  );
};

export default Camera;