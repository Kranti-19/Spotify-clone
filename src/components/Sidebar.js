import homeIcon from "../assets/home_icon.png";
import searchIcon from "../assets/search_icon.png";
import libraryIcon from "../assets/library_icon.png";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Spotify</h2>

      <div className="menu">

        <Link to="/" className="menu-item">
          <img src={homeIcon} alt="home" />
          <span>Home</span>
        </Link>

        <Link to="/search" className="menu-item">
          <img src={searchIcon} alt="search" />
          <span>Search</span>
        </Link>

        <div className="menu-item">
          <img src={libraryIcon} alt="library" />
          <span>Your Library</span>
        </div>

      </div>
    </div>
  );
}

export default Sidebar;