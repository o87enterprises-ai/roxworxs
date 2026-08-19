import React from 'react';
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

// Custom Gold Star Icon
const goldIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div style="font-size:24px;">⭐</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Team & Comms Markers
const baseIcon = new L.DivIcon({ html: '<div style="background:#333;color:#fff;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold;">B</div>', iconSize: [20, 20], iconAnchor: [10, 10] });
const leadIcon = new L.DivIcon({ html: '<div style="background:#333;color:#fff;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold;">L</div>', iconSize: [20, 20], iconAnchor: [10, 10] });
const crewIcon = new L.DivIcon({ html: '<div style="background:#333;color:#fff;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold;">C</div>', iconSize: [20, 20], iconAnchor: [10, 10] });
const radioIcon = new L.DivIcon({ html: '<div style="font-size:24px;">📡</div>', iconSize: [24, 24], iconAnchor: [12, 12] });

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
    <div className="relative w-full h-full">
      <MapContainer
        center={[PLACEHOLDER_LOCATION.lat, PLACEHOLDER_LOCATION.lng]}
        zoom={14}
        style={{ height: '100%', width: '100%', zIndex: 10 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {PLACEHOLDER_EUREKAS.map((e) => (
          <Marker key={e.id} position={[e.lat, e.lng]} icon={goldIcon}>
            <Popup>
              <strong>Eureka!</strong>
              <p>{e.desc}</p>
              <p><em>Directions: {e.directions}</em></p>
            </Popup>
          </Marker>
        ))}
        {PLACEHOLDER_TEAM.map((t) => (
          <Marker key={t.id} position={[t.lat, t.lng]} icon={t.icon}>
            <Popup>{t.label}</Popup>
          </Marker>
        ))}
        <Circle
          center={[PLACEHOLDER_LOCATION.lat, PLACEHOLDER_LOCATION.lng]}
          radius={20}
          pathOptions={{ color: '#FFD700', fillColor: '#FFD700', fillOpacity: 0.8 }}
        />
      </MapContainer>
    </div>
  );
}