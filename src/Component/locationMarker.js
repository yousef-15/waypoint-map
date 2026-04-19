import { useEffect, useState } from "react";
import { useMap, Marker } from "react-leaflet";

export default function LocationMarker({ myIcon }) {
  const map = useMap();
  const [currentPos, setCurrentPos] = useState(null);

  useEffect(() => {
    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const newPos = [latitude, longitude];
        setCurrentPos(newPos);
        map.setView(newPos, 18);
      },
      (err) => {
        console.log(err);
      },
      { enablehighAccuracy: true },
    );
    return () => navigator.geolocation.clearWatch(id);
  }, [map]);

  return <>{currentPos && <Marker position={currentPos} icon={myIcon} />}</>;
}
