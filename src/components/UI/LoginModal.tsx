import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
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
            className="glass-card rounded-2xl p-8 w-full max-w-md mx-4"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif gold-text tracking-wider">Welcome Back</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Email</label>
                <input type="email" placeholder="prospector@roxworxs.com" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#FFD700] outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Password</label>
                <input type="password" placeholder="••••••••" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#FFD700] outline-none transition-colors" />
              </div>
              <button className="w-full py-3 bg-[#FFD700] text-black font-bold rounded-xl hover:bg-[#e5b800] transition-colors shadow-lg">
                Sign In (Placeholder)
              </button>
              <div className="text-center text-xs text-gray-500 mt-2">
                No account? <span className="text-[#FFD700] cursor-pointer hover:underline">Sign up as Guest</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}