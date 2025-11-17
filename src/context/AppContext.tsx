import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Dress {
  id: string;
  name: string;
  imageUrl: string;
  price: string;
  category: 'male' | 'female';
  description: string;
}

interface AppContextType {
  selectedGender: 'male' | 'female' | null;
  setSelectedGender: (gender: 'male' | 'female' | null) => void;
  selectedDress: Dress | null;
  setSelectedDress: (dress: Dress | null) => void;
  capturedPhoto: string | null;
  setCapturedPhoto: (photo: string | null) => void;
  showConfetti: boolean;
  setShowConfetti: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [selectedGender, setSelectedGender] = useState<'male' | 'female' | null>(null);
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <AppContext.Provider
      value={{
        selectedGender,
        setSelectedGender,
        selectedDress,
        setSelectedDress,
        capturedPhoto,
        setCapturedPhoto,
        showConfetti,
        setShowConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};