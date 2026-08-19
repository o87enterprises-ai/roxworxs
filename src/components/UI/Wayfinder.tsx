import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface WayfinderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Wayfinder({ isOpen, onClose }: WayfinderProps) {
  const heading = 45; // degrees – replace with real heading data

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center text-white"
        >
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center bg-gradient-to-b from-black to-transparent">
            <h1 className="text-2xl font-bold text-yellow-400 tracking-widest">WAYFINDER</h1>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">
              <X size={28} />
            </button>
          </div>

          {/* Large Compass Graphic */}
          <div className="relative w-[300px] h-[300px] rounded-full border-2 border-yellow-400/50 flex items-center justify-center mt-10">
            <span className="absolute top-2 text-2xl font-bold text-yellow-400">N</span>
            <span className="absolute bottom-2 text-2xl font-bold text-white">S</span>
            <span className="absolute left-2 text-2xl font-bold text-white">W</span>
            <span className="absolute right-2 text-2xl font-bold text-white">E</span>

            {/* Direction Arrow */}
            <div
              className="absolute w-0 h-0 border-l-[40px] border-r-[40px] border-b-[80px] border-l-transparent border-r-transparent border-b-yellow-400 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
              style={{ transform: `rotate(${heading}deg)` }}
            />

            <div className="w-6 h-6 bg-black border-4 border-yellow-500 rounded-full z-10" />
          </div>

          {/* Navigation Bottom Card */}
          <div className="absolute bottom-20 left-6 right-6 bg-black/60 backdrop-blur-md border border-gray-700 rounded-xl p-6 text-center">
            <div className="text-gray-400 text-sm mb-1">Heading to</div>
            <div className="text-xl font-semibold text-yellow-400 mb-2">Sector 4B - Claim #7</div>
            <div className="flex justify-center gap-4 text-sm text-gray-300">
              <span className="bg-yellow-500/20 px-2 py-1 rounded text-yellow-300">1.4 km</span>
              <span className="bg-yellow-500/20 px-2 py-1 rounded text-yellow-300">ETA 12 min</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}