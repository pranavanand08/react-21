import React, { useState } from "react";

function TextChangePage() {
  const texts = [
    "Haii I am Pranav",
    "epdi irukenga ellarum",
  ];
  const [index, setIndex] = useState(0);

  const toggleText = () => {
    if (index === 0) {
      setIndex(1);
    } else {
      setIndex(0);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Text Change</h2>
      <p>{texts[index]}</p>
      <button onClick={toggleText}>Change Text</button>
    </div>
  );
}

export default TextChangePage;
