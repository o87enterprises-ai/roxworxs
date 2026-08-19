import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

interface CompassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMaximize: () => void;
}

export default function CompassModal({ isOpen, onClose, onMaximize }: CompassModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-20 left-6 z-40 w-64 glass-card rounded-2xl p-6"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-serif gold-text tracking-wider">COMPASS</h3>
            <div className="flex gap-2">
              <button onClick={onMaximize} className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <Maximize2 size={18} />
              </button>
              <button onClick={onClose} className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <X size={18} />
              </button>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center py-4">
            {/* Placeholder for device compass visual */}
            <div className="w-24 h-24 rounded-full border-2 border-[#FFD700]/30 flex items-center justify-center relative">
              <div className="absolute w-1 h-8 bg-[#FFD700] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 origin-bottom rotate-45" style={{ transformOrigin: 'bottom center' }}></div>
              <span className="text-xs text-gray-400 font-bold">N</span>
              <span className="absolute text-xs text-gray-400 bottom-2">S</span>
              <span className="absolute text-xs text-gray-400 left-2">W</span>
              <span className="absolute text-xs text-gray-400 right-2">E</span>
            </div>
            <p className="mt-4 text-xs text-gray-400 text-center">
              Tap maximize for<br />GPS Navigation.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}