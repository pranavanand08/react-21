import React from "react";

function Navbar({ currentPage, onChangePage }) {
  return (
    <nav className="navbar">
      <button
        className={currentPage === "color" ? "nav-button active" : "nav-button"}
        onClick={() => onChangePage("color")}
      >
        Color Change
      </button>
      <button
        className={currentPage === "image" ? "nav-button active" : "nav-button"}
        onClick={() => onChangePage("image")}
      >
        Image Change
      </button>
      <button
        className={currentPage === "text" ? "nav-button active" : "nav-button"}
        onClick={() => onChangePage("text")}
      >
        Text Change
      </button>
    </nav>
  );
}

export default Navbar;
