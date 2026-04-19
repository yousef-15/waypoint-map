import { MapContainer, Marker, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../CSS/Map.css";
import FlyToLocation from "./FlyToLocation";
import LocationMarker from "./locationMarker";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function MapComponent({
  currentLocation,
  markers,
  selectedPos,
  myIcon,
}) {
  return (
    <MapContainer
      center={[30.0444, 31.2357]} // Cairo, Egypt
      zoom={13}
      style={{
        height: "97%",
        width: "98%",
        marginBottom: "25px",
        borderRadius: "10px",
      }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <LocationMarker myIcon={myIcon} />
      {currentLocation && <Marker position={currentLocation} icon={myIcon} />}
      {markers.map((marker, index) => (
        <Marker key={index} position={[marker.lat, marker.lng]} icon={myIcon} />
      ))}
      {selectedPos && <FlyToLocation position={selectedPos} />}
    </MapContainer>
  );
}
