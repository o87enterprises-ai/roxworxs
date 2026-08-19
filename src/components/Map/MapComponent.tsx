import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default leaflet icon paths
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom Gold Star Icon for Eureka pins
const goldIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #FFD700; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid #0a0a0a; box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);">⭐</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// New Team & Comms Markers (Placeholders)
const baseIcon = new L.DivIcon({ html: '<div style="background:#4ade80; width:20px; height:20px; border-radius:4px; color:black; font-weight:bold; display:flex; justify-content:center; align-items:center; border:2px solid #0a0a0a;">B</div>', iconSize: [20,20], iconAnchor:[10,10] });
const leadIcon = new L.DivIcon({ html: '<div style="background:#3b82f6; width:20px; height:20px; border-radius:50%; color:white; font-weight:bold; display:flex; justify-content:center; align-items:center; border:2px solid #0a0a0a;">L</div>', iconSize: [20,20], iconAnchor:[10,10] });
const crewIcon = new L.DivIcon({ html: '<div style="background:#f59e0b; width:20px; height:20px; border-radius:50%; color:white; font-weight:bold; display:flex; justify-content:center; align-items:center; border:2px solid #0a0a0a;">C</div>', iconSize: [20,20], iconAnchor:[10,10] });
const radioIcon = new L.DivIcon({ html: '<div style="background:#ec4899; width:24px; height:24px; border-radius:50%; color:white; font-weight:bold; display:flex; justify-content:center; align-items:center; border:2px solid #0a0a0a; box-shadow: 0 0 15px rgba(236, 72, 153, 0.6);">📡</div>', iconSize: [24,24], iconAnchor:[12,12] });

const PLACEHOLDER_EUREKAS = [
  { id: 1, lat: 40.7128, lng: -74.0060, desc: "Found a massive quartz vein!", directions: "Follow the river north." },
  { id: 2, lat: 40.7300, lng: -74.1000, desc: "Old mine shaft discovered.", directions: "Trailhead off Route 9." },
];

const PLACEHOLDER_TEAM = [
  { id: 'base', lat: 40.7150, lng: -74.0200, label: 'Base', icon: baseIcon },
  { id: 'lead', lat: 40.7250, lng: -74.0400, label: 'Lead', icon: leadIcon },
  { id: 'crew', lat: 40.7200, lng: -74.0150, label: 'Crew', icon: crewIcon },
  { id: 'radio', lat: 40.7180, lng: -74.0300, label: 'Radio Tower (Active)', icon: radioIcon },
];

const PLACEHOLDER_LOCATION = { lat: 40.7210, lng: -74.0500 };

export default function MapComponent() {
  return (
    <MapContainer center={[PLACEHOLDER_LOCATION.lat, PLACEHOLDER_LOCATION.lng]} zoom={13} style={{ height: '100%', width: '100%', borderRadius: '12px' }}>
      {/* TERRAIN MAP TILES (OpenTopoMap) */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
        url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      />
      
      {/* Placeholder Eureka Markers */}
      {PLACEHOLDER_EUREKAS.map((e) => (
        <Marker key={e.id} position={[e.lat, e.lng]} icon={goldIcon}>
          <Popup>
            <div className="p-2 text-center">
              <strong className="gold-text">Eureka!</strong>
              <p className="text-sm">{e.desc}</p>
              <p className="text-xs text-gray-400 mt-1"><strong>Directions:</strong> {e.directions}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Team & Comms Markers */}
      {PLACEHOLDER_TEAM.map((t) => (
        <Marker key={t.id} position={[t.lat, t.lng]} icon={t.icon}>
          <Popup><span className="font-bold">{t.label}</span></Popup>
        </Marker>
      ))}

      {/* Live Location Pulse Dot */}
      <Circle 
        center={[PLACEHOLDER_LOCATION.lat, PLACEHOLDER_LOCATION.lng]} 
        pathOptions={{ color: '#00bfff', fillColor: '#00bfff', fillOpacity: 0.2, weight: 2 }}
        radius={150} 
      />
      <Circle 
        center={[PLACEHOLDER_LOCATION.lat, PLACEHOLDER_LOCATION.lng]} 
        pathOptions={{ color: '#00bfff', fillColor: '#00bfff', fillOpacity: 1, weight: 0 }}
        radius={10}
      />
    </MapContainer>
  );
}