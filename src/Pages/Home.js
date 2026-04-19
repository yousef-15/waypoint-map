import { useOutletContext } from "react-router-dom";
import MapComponent from "../Component/MapComponent";
import "../CSS/Home.css";

export default function Home() {
  const { currentPos, markers, selectedPos, myIcon } = useOutletContext();
  return (
    <MapComponent
      currentLocation={currentPos}
      markers={markers}
      selectedPos={selectedPos}
      myIcon={myIcon}
    />
  );
}
