// src/examples/ListExample.jsx
import React from "react";

function ListExample() {
  const items = ["BMW", "BENTLEY", "PAGANI"];
  return (
    <ul style={{ color: "#090000", fontSize: "24px" }}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default ListExample;