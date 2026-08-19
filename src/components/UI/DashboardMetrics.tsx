import { Gem, Users, MapPin } from 'lucide-react';

interface DashboardMetricsProps {
  onStatsClick: () => void;
}

const METRICS = [
  { label: 'Gold Found', value: '42.8g', icon: Gem, color: '#FFD700' },
  { label: 'Camp Members', value: '14', icon: Users, color: '#00bfff' },
  { label: 'Active Claims', value: '6', icon: MapPin, color: '#4ade80' },
];

export default function DashboardMetrics({ onStatsClick }: DashboardMetricsProps) {
  return (
    <div 
      onClick={onStatsClick}
      className="flex items-center justify-around gap-4 px-4 py-2 bg-black/60 backdrop-blur-md border-t border-yellow-500/30 cursor-pointer hover:bg-black/80 transition"
    >
      {METRICS.map((metric) => (
        <div key={metric.label} className="flex items-center gap-2">
          <metric.icon size={16} style={{ color: metric.color }} />
          <span className="text-white font-bold text-sm">{metric.value}</span>
          <span className="text-gray-400 text-xs hidden sm:inline">{metric.label}</span>
        </div>
      ))}
    </div>
  );
}