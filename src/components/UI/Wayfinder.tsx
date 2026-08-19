import { motion, AnimatePresence } from 'framer-motion';
import { X, Navigation } from 'lucide-react';

interface WayfinderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Wayfinder({ isOpen, onClose }: WayfinderProps) {
  // Mock rotation for the GPS arrow
  const heading = 45; // degrees

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl"
        >
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            
            {/* Close Button */}
            <button onClick={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white z-10">
              <X size={32} />
            </button>

            <h2 className="absolute top-6 left-6 text-2xl font-serif gold-text tracking-wider">WAYFINDER</h2>

            {/* GPS Compass & Arrow */}
            <div className="relative w-80 h-80 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-[#FFD700]/30 flex items-center justify-center">
                <span className="absolute top-4 text-white font-bold text-xl">N</span>
                <span className="absolute bottom-4 text-white font-bold text-xl">S</span>
                <span className="absolute left-4 text-white font-bold text-xl">W</span>
                <span className="absolute right-4 text-white font-bold text-xl">E</span>
              </div>
              {/* Rotating Direction Arrow */}
              <motion.div
                animate={{ rotate: heading }}
                transition={{ type: 'spring', stiffness: 50 }}
                className="text-[#FFD700]"
              >
                <Navigation size={80} fill="#FFD700" />
              </motion.div>
            </div>

            {/* Waypoint Indicator */}
            <div className="mt-12 flex flex-col items-center glass-card px-6 py-4 rounded-xl">
              <p className="text-sm text-gray-400">Heading to</p>
              <p className="text-lg font-bold text-white">Sector 4B - Claim #7</p>
              <p className="text-xs text-[#FFD700] mt-1">1.4 km · ETA 12 min</p>
            </div>

            {/* Opaque Line overlay (simulated) */}
            <div className="absolute top-1/2 left-1/2 w-[2px] h-[40vh] bg-[#FFD700]/30 -translate-x-1/2 -translate-y-1/2" style={{ transformOrigin: 'bottom center', transform: `translateX(-50%) translateY(-50%) rotate(${heading}deg)` }}></div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}