import React from "react";
import logo from "../../assets/logo.jpg";
import "./Navbar.css";

const Navbar = ({ genres, onSelectGenre, onSearch, onShowAll }) => {
  return (
    <div className="navbar">
      <div className="left">
        <img src={logo} className="logo" alt="Logo" />
        <h1 className="title">Digital Library</h1>
      </div>

      {}
      <div className="right">
        <button className="nav-btn" onClick={onShowAll}>
          All
        </button>

        <select
          className="genre-dropdown"
          onChange={(e) => onSelectGenre(e.target.value)}
        >
          <option value="All">Genre</option>
          {genres.map((g, index) => (
            <option key={index} value={g}>
              {g}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="search"
          placeholder="Search books..."
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Navbar;
