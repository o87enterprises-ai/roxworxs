import React, { useState, useEffect } from 'react';

interface MiniCompassClockProps {
  onExpand: () => void;
}

const MiniCompassClock: React.FC<MiniCompassClockProps> = ({ onExpand }) => {
  const [time, setTime] = useState(new Date());
  const [orientation, setOrientation] = useState(0);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Listen to device orientation for compass
  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.webkitCompassHeading !== undefined && event.webkitCompassHeading !== null) {
        setOrientation(event.webkitCompassHeading);
      } else if (event.alpha !== null) {
        setOrientation(360 - event.alpha);
      }
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();
  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  return (
    <button
      onClick={onExpand}
      className="relative w-20 h-20 rounded-full bg-black/50 backdrop-blur-md border-2 border-yellow-400 shadow-lg cursor-pointer hover:scale-105 transition-transform group"
    >
      {/* Outer Compass Ring Labels */}
      <div className="absolute inset-0 rounded-full flex items-center justify-center text-[8px] text-yellow-400 font-bold pointer-events-none">
        <span className="absolute top-1 left-1/2 -translate-x-1/2">N</span>
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2">S</span>
        <span className="absolute left-1 top-1/2 -translate-y-1/2">W</span>
        <span className="absolute right-1 top-1/2 -translate-y-1/2">E</span>
      </div>

      {/* Compass Needle (rotates with device orientation) */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-100 ease-out flex items-center justify-center"
        style={{ transform: `rotate(${-orientation}deg)` }}
      >
        <div className="w-1 h-8 bg-red-500 rounded-full relative top-2" />
        <div className="w-1 h-8 bg-gray-300 rounded-full relative bottom-2" />
      </div>

      {/* Clock Hands (always visible in center) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className="w-1 h-5 bg-yellow-400 rounded-full absolute bottom-1/2 origin-bottom transition-all"
          style={{ transform: `rotate(${hourDeg}deg)` }}
        />
        <div
          className="w-0.5 h-7 bg-yellow-400/80 rounded-full absolute bottom-1/2 origin-bottom transition-all"
          style={{ transform: `rotate(${minuteDeg}deg)` }}
        />
        <div className="w-2 h-2 bg-yellow-500 rounded-full z-10" />
      </div>
    </button>
  );
};

export default MiniCompassClock;