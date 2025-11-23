import React, { useState } from "react";

function ImageChangePage() {
  const images = ["/1.avif", "/2.avif"];
  const [index, setIndex] = useState(0);

  const toggleImage = () => {
    if (index === 0) {
      setIndex(1);
    } else {
      setIndex(0);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Image Toggle</h2>
      <button onClick={toggleImage}>Change Image</button>
      <img
        src={images[index]}
        alt={`Image ${index + 1}`}
        style={{ marginTop: "20px", maxWidth: "300px", borderRadius: "10px" }}
      />
    </div>
  );
}

export default ImageChangePage;
