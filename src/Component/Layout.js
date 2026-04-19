import Navbar from "./Navbar";
import SideNavbar from "./SideNavbar";
import { useState, useEffect } from "react";
import L from "leaflet";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [currentPos, setCurrentPos] = useState(null);
  const [markers, setMarkers] = useState(() => {
    const savedMarkers = localStorage.getItem("markers");
    return savedMarkers ? JSON.parse(savedMarkers) : [];
  });
  const [selectedPos, setSelectedPos] = useState(null);

  const myIcon = L.divIcon({
    className: "",
    html: `<div style="
    background-color: #8126cf;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 0 6px rgba(0,0,0,0.4);
  "></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });

  useEffect(() => {
    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentPos([latitude, longitude]);
      },
      (err) => console.log(err),
      { enableHighAccuracy: true },
    );

    return () => navigator.geolocation.clearWatch(id);
  }, []);

  useEffect(() => {
    localStorage.setItem("markers", JSON.stringify(markers));
  }, [markers]);

  return (
    <div className="home">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="sidenavbar">
        <SideNavbar
          currentLocation={currentPos}
          markers={markers}
          setMarkers={setMarkers}
          setSelectedPos={setSelectedPos}
        />
      </div>
      <div className="map">
        <Outlet context={{ currentPos, markers, selectedPos, myIcon }} />
      </div>
    </div>
  );
}
