import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map, Gem, Mic, Home, User } from 'lucide-react';

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
}

export default function SidebarMenu({ isOpen, onClose, onNavigate }: SidebarMenuProps) {
  const menuItems = [
    { icon: Home, label: 'Home', view: 'home' },
    { icon: Map, label: 'Map', view: 'map' },
    { icon: Gem, label: 'Eureka', view: 'eureka' },
    { icon: Mic, label: 'Comms', view: 'comms' },
    { icon: User, label: 'Profile', view: 'profile' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-0 left-0 h-full w-64 bg-black/90 backdrop-blur-xl border-r border-yellow-500/30 z-50 p-6 flex flex-col"
          >
            <div className="flex justify-end mb-8">
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                <X size={28} />
              </button>
            </div>
            <div className="flex-1 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className="flex items-center gap-4 w-full text-left text-gray-300 hover:text-yellow-400 transition text-lg font-medium p-2 rounded hover:bg-white/5"
                >
                  <item.icon size={22} />
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-700 pt-4 text-xs text-gray-500">
              ROX WORXS v0.1
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}