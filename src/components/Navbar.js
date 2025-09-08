// components/Navbar.js
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Anime List</Link>
      <Link to="/add">Add Anime</Link>
    </nav>
  );
}
