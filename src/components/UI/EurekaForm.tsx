import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface EurekaFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EurekaForm({ isOpen, onClose }: EurekaFormProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-2xl p-6 w-full max-w-md mx-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-serif gold-text tracking-wider">Eureka! ⛏️</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description</label>
                <input type="text" placeholder="What did you find?" className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-[#FFD700] outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Directions</label>
                <input type="text" placeholder="How to get there?" className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-[#FFD700] outline-none transition-colors" />
              </div>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 bg-[#FFD700] text-black font-bold rounded-lg hover:bg-[#e5b800] transition-colors">Upload Photo</button>
                <span className="text-xs text-gray-500">Optional</span>
              </div>
              
              <button className="w-full mt-4 py-3 bg-[#FFD700]/20 border border-[#FFD700] text-[#FFD700] rounded-xl font-bold hover:bg-[#FFD700]/30 transition-colors">
                Submit Finding (Placeholder)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
