import { NavLink } from "react-router-dom";
import "../css/navbar.css";
import CategoryPanel from "./CategoryPanel";
import { FiSearch } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { useState } from "react";

function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <>
    <nav className="navbar">

      <div className="logo">
        Movie<span>Explorer</span>
      </div>

  <ul className="nav-links">

  <li>
    <NavLink to="/">Home</NavLink>
  </li>

  <li>
    <NavLink to="/movies">Movies</NavLink>
  </li>

  <li>
    <NavLink to="/shows">TV Shows</NavLink>
  </li>

  <li>
    <NavLink to="/trending">Trending</NavLink>
  </li>

  <li>
    <NavLink to="/mylist">My List</NavLink>
  </li>

  <li>
    <button
      className="category-btn"
      onClick={() => setShowDropdown(!showDropdown)}
    >
      Categories
    </button>
  </li>

</ul>

      <div className="nav-icons">

        <input
          type="text"
          placeholder="Search movies..."
          className={showSearch ? "search-input active" : "search-input"} />

        <FiSearch
          className="icon"
          onClick={() => setShowSearch(!showSearch)} />

        <FaRegHeart className="icon" />
        <HiOutlineUserCircle className="icon profile" />

      </div>
    </nav>
    {showDropdown && <CategoryPanel />}
    </>
  );
}

export default Navbar;