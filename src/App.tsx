import { useState } from 'react';
// import { Canvas } from '@react-three/fiber';   <-- DELETE THIS LINE
import { motion } from 'framer-motion';
import { Menu, MapPin, Gem, Mic, User } from 'lucide-react';
import Scene from './components/3D/Scene';
import CompassModal from './components/UI/CompassModal';
import MapComponent from './components/Map/MapComponent';
import AlertsPanel from './components/UI/AlertsPanel';
import DashboardMetrics from './components/UI/DashboardMetrics';
import EurekaForm from './components/UI/EurekaForm';
import CommsPanel from './components/UI/CommsPanel';
import LoginModal from './components/UI/LoginModal';
import Wayfinder from './components/UI/Wayfinder';

function App() {
  const [showMap, setShowMap] = useState(false);
  const [isCompassOpen, setIsCompassOpen] = useState(true);
  const [isEurekaOpen, setIsEurekaOpen] = useState(false);
  const [isCommsOpen, setIsCommsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isWayfinderOpen, setIsWayfinderOpen] = useState(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      
      {/* 3D Canvas */}
      <div className={`absolute inset-0 z-0 transition-opacity duration-500 ${showMap ? 'opacity-20' : 'opacity-100'}`}>
        <Scene />
      </div>

      {/* Map Overlay */}
      <div className={`absolute inset-0 z-10 transition-opacity duration-500 ${showMap ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="w-full h-full p-4 pt-20 pb-24">
          <MapComponent />
        </div>
      </div>

      {/* Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="absolute top-0 left-0 right-0 z-20 px-4 py-3 backdrop-blur-md bg-black/20 border-b border-white/10"
      >
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <motion.div 
            className="flex items-center gap-4 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Menu className="text-[#FFD700]" size={28} />
            <span className="text-xl font-bold tracking-wider text-[#FFD700]">ROX WORXS</span>
          </motion.div>
          <nav className="flex items-center gap-6 text-sm text-gray-300">
            <motion.span whileHover={{ color: '#FFD700' }} className="cursor-pointer transition-colors hidden sm:block">Dashboard</motion.span>
            <motion.span whileHover={{ color: '#FFD700' }} className="cursor-pointer transition-colors hidden sm:block">About</motion.span>
            {/* Login Button in Navbar */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsLoginOpen(true)}
              className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full hover:border-[#FFD700] transition-colors"
            >
              <User size={16} className="text-[#FFD700]" />
              <span className="text-xs font-medium">Login</span>
            </motion.button>
          </nav>
        </div>
      </motion.header>

      {/* UI Overlays (Left Side) */}
      <div className="absolute top-20 left-4 z-20 flex flex-col gap-4 max-w-xs pointer-events-none">
        <div className="pointer-events-auto"><AlertsPanel /></div>
        <div className="pointer-events-auto"><DashboardMetrics /></div>
      </div>

      {/* Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />

      {/* Wayfinder (Fullscreen GPS) */}
      <Wayfinder isOpen={isWayfinderOpen} onClose={() => setIsWayfinderOpen(false)} />

      {/* Comms Panel (Bottom Right) */}
      <CommsPanel isOpen={isCommsOpen} onClose={() => setIsCommsOpen(false)} />

      {/* Compass Modal (Bottom Left) */}
      <CompassModal 
        isOpen={isCompassOpen} 
        onClose={() => setIsCompassOpen(false)} 
        onMaximize={() => setIsWayfinderOpen(true)} 
      />

      {/* Toggle Map Button (Bottom Center) */}
      <motion.button
        initial={{ scale: 0, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowMap(!showMap)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-6 py-3 bg-black/40 backdrop-blur-md border border-[#FFD700]/50 rounded-full text-[#FFD700] hover:bg-[#FFD700]/20 transition-all shadow-lg"
      >
        <MapPin size={20} />
        <span className="font-medium">Toggle Map</span>
      </motion.button>

      {/* Eureka FAB & Comms FAB (Bottom Right) */}
      <div className="absolute bottom-8 right-4 z-30 flex flex-col gap-4">
        <motion.button
          initial={{ scale: 0, x: 50 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.3 }}
          whileHover={{ scale: 1.15, boxShadow: '0 0 25px rgba(255, 215, 0, 0.5)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsCommsOpen(!isCommsOpen)}
          className="p-4 bg-[#ec4899] rounded-full shadow-xl text-white font-bold relative"
          title="Crew Comms"
        >
          <Mic size={28} />
          {isCommsOpen && <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>}
        </motion.button>

        <motion.button
          initial={{ scale: 0, x: 50 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.4 }}
          whileHover={{ scale: 1.15, boxShadow: '0 0 25px rgba(255, 215, 0, 0.5)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsEurekaOpen(true)}
          className="p-4 bg-[#FFD700] rounded-full shadow-xl text-black font-bold"
          title="Eureka! Share a finding"
        >
          <Gem size={28} />
        </motion.button>
      </div>

      {/* Eureka Form Modal */}
      <EurekaForm isOpen={isEurekaOpen} onClose={() => setIsEurekaOpen(false)} />
    </div>
  );
}

export default App;