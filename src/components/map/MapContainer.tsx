'use client';

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer } from 'react-leaflet';
import { useDashboard } from '@/context/DashboardContext';
import { MAP_CENTER, MAP_DEFAULT_ZOOM } from '@/lib/constants';
import HospitalMarker from './HospitalMarker';
import MapLegend from './MapLegend';

export default function Map() {
  const { filteredFacilities } = useDashboard();

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        zoom={MAP_DEFAULT_ZOOM}
        className="h-full w-full z-0"
        zoomControl={true}
        attributionControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院</a>'
          url="https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"
        />
        {filteredFacilities.map((facility) => (
          <HospitalMarker key={facility.id} facility={facility} />
        ))}
      </MapContainer>
      <MapLegend />
    </div>
  );
}
