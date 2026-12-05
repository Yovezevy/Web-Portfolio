import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { soundEngine } from '../utils/soundEffects';

interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playHover: () => void;
  playClick: () => void;
  playTerminalKey: () => void;
  playSuccess: () => void;
  playAlert: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

const STORAGE_KEY = 'netdev_sound_v1';

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  // Delegated global click feedback when HUD sound is enabled
  useEffect(() => {
    if (!soundEnabled) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, [role="button"], input[type="radio"]')) {
        soundEngine.playClick();
      }
    };
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.playSuccess();
      }
      return next;
    });
  }, []);

  const playHover = useCallback(() => {
    if (soundEnabled) soundEngine.playHover();
  }, [soundEnabled]);

  const playClick = useCallback(() => {
    if (soundEnabled) soundEngine.playClick();
  }, [soundEnabled]);

  const playTerminalKey = useCallback(() => {
    if (soundEnabled) soundEngine.playTerminalKey();
  }, [soundEnabled]);

  const playSuccess = useCallback(() => {
    if (soundEnabled) soundEngine.playSuccess();
  }, [soundEnabled]);

  const playAlert = useCallback(() => {
    if (soundEnabled) soundEngine.playAlert();
  }, [soundEnabled]);

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        playHover,
        playClick,
        playTerminalKey,
        playSuccess,
        playAlert,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return ctx;
};
