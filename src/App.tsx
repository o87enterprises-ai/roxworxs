import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MapPin, Gem, Mic, User } from 'lucide-react';
import Scene from './components/3D/Scene';
import MapComponent from './components/Map/MapComponent';
import DashboardMetrics from './components/UI/DashboardMetrics';
import EurekaForm from './components/UI/EurekaForm';
import CommsPanel from './components/UI/CommsPanel';
import LoginModal from './components/UI/LoginModal';
import Wayfinder from './components/UI/Wayfinder';
import MiniCompassClock from './components/UI/MiniCompassClock';
import SidebarMenu from './components/UI/SidebarMenu';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'map'>('home');
  const [isCompassOpen, setIsCompassOpen] = useState(true);
  const [isEurekaOpen, setIsEurekaOpen] = useState(false);
  const [isCommsOpen, setIsCommsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isWayfinderOpen, setIsWayfinderOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAlertOverlay, setShowAlertOverlay] = useState(false);
  const [showAlertsPopover, setShowAlertsPopover] = useState(false);

  // For alert overlay on stats click
  const handleStatsClick = () => {
    setShowAlertOverlay(true);
    setTimeout(() => setShowAlertOverlay(false), 4000); // auto-hide after 4s
  };

  const navigateTo = (view: string) => {
    if (view === 'home') {
      setCurrentView('home');
      // also close any open modals
      setIsEurekaOpen(false);
      setIsCommsOpen(false);
    } else if (view === 'map') {
      setCurrentView('map');
    } else if (view === 'eureka') {
      setIsEurekaOpen(true);
    } else if (view === 'comms') {
      setIsCommsOpen(true);
    } else if (view === 'profile') {
      setIsLoginOpen(true);
    }
  };

  const goHome = () => {
    setCurrentView('home');
    setIsEurekaOpen(false);
    setIsCommsOpen(false);
    setShowAlertsPopover(false);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans">
      {/* 3D Canvas (always background) */}
      <Scene />

      {/* Map Overlay – only when in map view */}
      {currentView === 'map' && (
        <div className="absolute inset-0 z-20 flex flex-col">
          <div className="flex-1 relative">
            <MapComponent />
          </div>
          {/* Stats bar – click triggers alert overlay */}
          <DashboardMetrics onStatsClick={handleStatsClick} />
        </div>
      )}

      {/* Transient Alert Overlay (appears on stats click) */}
      <AnimatePresence>
        {showAlertOverlay && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 bg-black/80 backdrop-blur-md border border-red-500/50 rounded-xl p-4 w-80 text-center text-sm text-gray-200 pointer-events-none"
          >
            <div className="font-bold text-red-400 mb-1">🔥 LIVE ALERTS</div>
            <div>Flash flood warning in sector 4B</div>
            <div className="text-xs text-gray-500 mt-1">Check the alert bell for more</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header (fixed) */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 flex justify-between items-start pointer-events-none">
        {/* Left: Hamburger menu + Alert bell below it */}
        <div className="flex flex-col items-start gap-2 pointer-events-auto">
          <button onClick={() => setIsMenuOpen(true)} className="text-white hover:text-yellow-400 transition">
            <Menu size={28} />
          </button>
          {/* Alert Bell – placed below hamburger */}
          <div className="relative">
            <button
              onClick={() => setShowAlertsPopover(!showAlertsPopover)}
              className="p-2 bg-black/60 backdrop-blur-md rounded-full border border-yellow-500 text-yellow-400 shadow-lg hover:bg-yellow-500 hover:text-black transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[8px] flex items-center justify-center text-white">3</div>
            </button>
            {/* Popover – appears below the bell */}
            {showAlertsPopover && (
              <div className="absolute left-0 mt-2 p-4 bg-black/80 backdrop-blur-md rounded-xl border border-red-500/50 w-64 text-sm text-gray-300 z-50">
                <div className="font-bold text-red-400 mb-2 text-xs uppercase">Live Alerts</div>
                <div className="space-y-2">
                  <div className="bg-red-900/30 p-2 rounded border-l-2 border-red-500">
                    <p className="text-white">Flash flood warning in sector 4B</p>
                    <span className="text-[10px] text-gray-500">2 min ago</span>
                  </div>
                  <div className="p-2 border-l-2 border-orange-500">
                    <p className="text-white">Bear activity detected near Camp Omega</p>
                    <span className="text-[10px] text-gray-500">15 min ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Logo – click to go home */}
        <button
          onClick={goHome}
          className="pointer-events-auto text-xl font-black text-yellow-400 tracking-widest uppercase hover:scale-105 transition"
        >
          ROX WORXS
        </button>

        {/* Right: Login button + Mini Compass below it */}
        <div className="flex flex-col items-end gap-2 pointer-events-auto">
          <button
            onClick={() => setIsLoginOpen(true)}
            className="px-4 py-1.5 rounded-full border border-gray-600 text-gray-300 text-sm bg-black/40 backdrop-blur flex items-center gap-2 hover:border-yellow-400 transition"
          >
            <User size={16} />
            Login
          </button>
          {/* Mini Compass – always visible, below Login */}
          <MiniCompassClock onExpand={() => setIsWayfinderOpen(true)} />
        </div>
      </div>

      {/* Toggle Map Button (Bottom Center) – only show when not in map view */}
      {currentView !== 'map' && (
        <button
          onClick={() => setCurrentView('map')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-6 py-3 bg-black/40 backdrop-blur-md border border-[#FFD700]/50 rounded-full text-[#FFD700] hover:bg-[#FFD700]/20 transition-all shadow-lg"
        >
          <MapPin size={20} />
          Show Map
        </button>
      )}

      {/* Map view also shows FABs for Eureka & Comms */}
      {currentView === 'map' && (
        <div className="absolute bottom-24 right-4 z-30 flex flex-col gap-3">
          <button
            onClick={() => setIsCommsOpen(!isCommsOpen)}
            className="p-4 bg-[#ec4899] rounded-full shadow-xl text-white font-bold relative"
            title="Crew Comms"
          >
            <Mic size={24} />
          </button>
          <button
            onClick={() => setIsEurekaOpen(true)}
            className="p-4 bg-[#FFD700] rounded-full shadow-xl text-black font-bold"
            title="Eureka! Share a finding"
          >
            <Gem size={24} />
          </button>
        </div>
      )}

      {/* Modals & Sidebar */}
      <SidebarMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onNavigate={navigateTo} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <Wayfinder isOpen={isWayfinderOpen} onClose={() => setIsWayfinderOpen(false)} />
      <CommsPanel isOpen={isCommsOpen} onClose={() => setIsCommsOpen(false)} />
      <EurekaForm isOpen={isEurekaOpen} onClose={() => setIsEurekaOpen(false)} />
    </div>
  );
}

export default App;