import "../CSS/SideNavbar.css";
import { useState } from "react";

export default function SideNavbar({
  currentLocation,
  markers,
  setMarkers,
  setSelectedPos,
}) {
  const [pointName, setPointName] = useState("");

  function handleAddPoint(e) {
    e.preventDefault();
    if (!currentLocation) return;

    const [lat, lng] = currentLocation;

    setMarkers((prev) => [
      ...prev,
      { lat, lng, name: pointName, id: Date.now() },
    ]);
    setPointName("");
  }

  function handleDeletePoint(e, id) {
    e.stopPropagation();
    setMarkers((prev) => prev.filter((marker) => marker.id !== id));
  }

  return (
    <>
      <div className="Uinfo">
        <div className="image">
          <img src="/Profile.jpg" alt="#ProfilePic" />
        </div>
        <div>
          <p className="username">Yousef</p>
          <p className="email">yousefwaleed15@gmail.com</p>
        </div>
      </div>
      <div className="waypoints">
        {markers.map((loc, i) => (
          <div
            key={loc.id || i}
            className="points"
            onClick={() => setSelectedPos([loc.lat, loc.lng])}
          >
            <span>{loc.name || `Point ${i + 1}`}</span>
            <img
              src="./remove.png"
              alt="delete"
              className="delete-icon"
              onClick={(e) => handleDeletePoint(e, loc.id)}
            />
          </div>
        ))}
      </div>
      <div className="add-points">
        <input
          type="text"
          placeholder="Enter point name..."
          value={pointName}
          onChange={(e) => setPointName(e.target.value)}
          disabled={!currentLocation}
        />
        <button
          className="addpoint"
          onClick={handleAddPoint}
          disabled={!currentLocation || !pointName.trim()}
        >
          Add Point
        </button>
      </div>
    </>
  );
}
