import { Link } from "react-router-dom";
import "../CSS/Navbar.css";

export default function Navbar() {
  return (
    <>
      <div className="tabs">
        <h1>WayPoint Navigator</h1>
        <Link to="/" className="active">
          Home
        </Link>
      </div>
    </>
  );
}
