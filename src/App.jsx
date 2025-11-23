import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ColorChangePage from "./components/ColorChangePage.jsx";
import ImageChangePage from "./components/ImageChangePage.jsx";
import TextChangePage from "./components/TextChangePage.jsx";

const pages = {
  color: <ColorChangePage />,
  image: <ImageChangePage />,
  text: <TextChangePage />,
};

function App() {
  const [currentPage, setCurrentPage] = useState("color");

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onChangePage={setCurrentPage} />
      <div className="page-container">{pages[currentPage]}</div>
    </div>
  );
}

export default App;
