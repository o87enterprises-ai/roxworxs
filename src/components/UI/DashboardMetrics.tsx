import { motion } from 'framer-motion';
import { Gem, Users, MapPin } from 'lucide-react';

// Backend Placeholder Data
const METRICS = [
  { label: 'Gold Found', value: '42.8g', icon: Gem, color: '#FFD700' },
  { label: 'Camp Members', value: '14', icon: Users, color: '#00bfff' },
  { label: 'Active Claims', value: '6', icon: MapPin, color: '#4ade80' },
];

export default function DashboardMetrics() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card rounded-2xl p-4 w-full max-w-sm"
    >
      <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider mb-3">Prospecting Stats</h3>
      <div className="grid grid-cols-3 gap-2">
        {METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col items-center p-2 bg-white/5 rounded-lg">
            <metric.icon size={24} style={{ color: metric.color }} />
            <span className="text-lg font-bold text-white mt-1">{metric.value}</span>
            <span className="text-[10px] text-gray-400">{metric.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
