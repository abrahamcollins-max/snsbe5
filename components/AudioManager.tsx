import React, { useEffect, useRef } from 'react';

interface AudioManagerProps {
  enabled: boolean;
  moonlightMode?: boolean;
}

const AudioManager: React.FC<AudioManagerProps> = ({ enabled, moonlightMode = false }) => {
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  
  // Audio Sources
  const WIND_SOUND = 'https://cdn.freesound.org/previews/266/266683_4486188-lq.mp3';
  const NIGHT_SOUND = 'https://cdn.freesound.org/previews/235/235319_4030739-lq.mp3'; // Crickets/Night

  useEffect(() => {
    // Initialize audio element
    const audio = new Audio(WIND_SOUND); 
    audio.loop = true;
    audio.volume = 0.05; 
    ambientRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Handle Mode Switching (Track Change)
  useEffect(() => {
    if (!ambientRef.current) return;
    
    const wasPlaying = !ambientRef.current.paused;
    const currentSrc = ambientRef.current.src;
    const targetSrc = moonlightMode ? NIGHT_SOUND : WIND_SOUND;

    // Check if source actually needs changing to avoid interruptions
    // Note: src property usually resolves to absolute URL, check endsWith
    if (!currentSrc.endsWith(targetSrc.split('/').pop() || '')) {
         // Crossfade logic could go here, but doing hard switch for simplicity
         ambientRef.current.src = targetSrc;
         if (wasPlaying && enabled) {
             ambientRef.current.play().catch(() => {});
         }
    }
  }, [moonlightMode, enabled]);

  // Handle Enable/Disable
  useEffect(() => {
    if (ambientRef.current) {
      if (enabled) {
        ambientRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
      } else {
        ambientRef.current.pause();
      }
    }
  }, [enabled]);

  // Global click listener for interaction sounds
  useEffect(() => {
    if (!enabled) return;

    const playClick = () => {
        const clickSound = new Audio('https://cdn.freesound.org/previews/614/614749_11702717-lq.mp3'); // Parchment/Paper sound
        clickSound.volume = 0.1;
        clickSound.play().catch(() => {});
    };

    const handleInteraction = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
            playClick();
        }
    };

    window.addEventListener('click', handleInteraction);
    return () => window.removeEventListener('click', handleInteraction);
  }, [enabled]);

  return null; // Headless component
};

export default AudioManager;