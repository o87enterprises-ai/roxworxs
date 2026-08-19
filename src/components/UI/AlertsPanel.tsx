import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Siren } from 'lucide-react';

interface Alert {
  id: number;
  type: 'emergency' | 'predator' | 'info';
  message: string;
  time: string;
}

const PLACEHOLDER_ALERTS: Alert[] = [
  { id: 1, type: 'emergency', message: 'Flash flood warning in sector 4B', time: '2 min ago' },
  { id: 2, type: 'predator', message: 'Bear activity detected near Camp Omega', time: '15 min ago' },
  { id: 3, type: 'info', message: 'New claim registered at Rox Worxs HQ', time: '1 hour ago' },
];

export default function AlertsPanel() {
  const getIcon = (type: string) => {
    if (type === 'emergency') return <AlertTriangle className="text-red-500" size={16} />;
    if (type === 'predator') return <Siren className="text-orange-500" size={16} />;
    return <Shield className="text-blue-400" size={16} />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-4 w-full max-w-sm overflow-hidden"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">Live Alerts</h3>
        <span className="text-xs text-green-400 animate-pulse">● Live</span>
      </div>
      <div className="space-y-2">
        {PLACEHOLDER_ALERTS.map((alert) => (
          <div key={alert.id} className="flex items-start gap-3 p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="mt-1">{getIcon(alert.type)}</div>
            <div className="flex-1">
              <p className="text-xs text-gray-200">{alert.message}</p>
              <p className="text-[10px] text-gray-500">{alert.time}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
