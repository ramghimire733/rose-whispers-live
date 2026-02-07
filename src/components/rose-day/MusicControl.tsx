import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const cinematicEase = [0.22, 1, 0.36, 1] as const;

const MusicControl = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasTriedAutoPlay = useRef(false);

  useEffect(() => {
    // Create audio element
    const audio = new Audio(
      "https://cdn.pixabay.com/audio/2024/02/14/audio_ab14af3221.mp3"
    );
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";
    
    audioRef.current = audio;

    // Handle audio errors
    audio.addEventListener('error', (e) => {
      console.error("Audio error:", e);
      setIsPlaying(false);
    });

    // Auto-play function with fade-in
    const autoPlay = async () => {
      if (!audio || hasTriedAutoPlay.current) return;
      
      try {
        // Set volume to 0 first
        audio.volume = 0;
        
        // Attempt to play
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
          await playPromise;
          hasTriedAutoPlay.current = true;
          
          // Smooth fade-in after play starts
          const fadeIn = setInterval(() => {
            if (audio && audio.volume < 0.3) {
              audio.volume = Math.min(0.3, audio.volume + 0.015);
            } else {
              clearInterval(fadeIn);
            }
          }, 60);
          
          setIsPlaying(true);
        }
      } catch (error) {
        // If autoplay fails (browser policy), set to paused state
        console.log("Auto-play blocked. User can click to play.");
        setIsPlaying(false);
        hasTriedAutoPlay.current = false; // Allow retry on user interaction
      }
    };

    // Try auto-play after audio is ready
    const handleCanPlay = () => {
      if (!hasTriedAutoPlay.current) {
        setTimeout(() => {
          autoPlay();
        }, 1500);
      }
    };

    audio.addEventListener('canplaythrough', handleCanPlay, { once: true });
    audio.addEventListener('loadeddata', handleCanPlay, { once: true });

    // Also try immediately (in case audio is cached)
    setTimeout(() => {
      if (audio.readyState >= 2 && !hasTriedAutoPlay.current) {
        autoPlay();
      }
    }, 2000);

    // Fallback: try on first user interaction if autoplay was blocked
    const handleUserInteraction = () => {
      if (!isPlaying && audioRef.current && !hasTriedAutoPlay.current) {
        autoPlay();
      }
    };

    document.addEventListener('click', handleUserInteraction, { once: true });
    document.addEventListener('touchstart', handleUserInteraction, { once: true });

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('loadeddata', handleCanPlay);
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) {
      // Reinitialize if needed
      const audio = new Audio(
        "https://cdn.pixabay.com/audio/2024/02/14/audio_ab14af3221.mp3"
      );
      audio.loop = true;
      audio.volume = 0;
      audioRef.current = audio;
    }

    if (isPlaying) {
      // Fade out and pause
      const fadeOut = setInterval(() => {
        if (audioRef.current && audioRef.current.volume > 0.03) {
          audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.03);
        } else {
          clearInterval(fadeOut);
          audioRef.current?.pause();
          setIsPlaying(false);
        }
      }, 60);
    } else {
      // Play and fade in
      try {
        if (audioRef.current.paused || audioRef.current.ended) {
          audioRef.current.currentTime = 0;
          await audioRef.current.play();
        }
        const fadeIn = setInterval(() => {
          if (audioRef.current && audioRef.current.volume < 0.3) {
            audioRef.current.volume = Math.min(0.3, audioRef.current.volume + 0.015);
          } else {
            clearInterval(fadeIn);
          }
        }, 60);
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 1.2, ease: cinematicEase }}
      className="fixed bottom-8 right-8 z-40"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleMusic}
        className="w-11 h-11 rounded-full bg-background/60 backdrop-blur-xl border border-foreground/5 flex items-center justify-center transition-all duration-500 hover:border-foreground/10"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Volume2 className="w-4 h-4 text-foreground/60" />
            </motion.div>
          ) : (
            <motion.div
              key="paused"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <VolumeX className="w-4 h-4 text-foreground/30" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
};

export default MusicControl;
