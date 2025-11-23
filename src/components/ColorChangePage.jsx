import React, { useState } from "react";

function ColorChangePage() {
  const [isGreen, setIsGreen] = useState(false);

  const toggleColor = () => {
    if (isGreen === false) {
      setIsGreen(true);
    } else {
      setIsGreen(false);
    }
  };

  const style = {
    backgroundColor: isGreen ? "green" : "black",
    color: "white",
    height: "250px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
  };

  return (
    <div style={style}>
      <h2>Background Color Toggle</h2>
      <button onClick={toggleColor}>
        {isGreen ? "Change to Black" : "Change to Green"}
      </button>
    </div>
  );
}

export default ColorChangePage;
