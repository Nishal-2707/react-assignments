// src/examples/ComponentsExample.jsx
import React from "react";

function Welcome(props) {
  return <h2 style={{ color: "#080000" }}>Hello, {props.name}</h2>;
}

function ComponentsExample() {
  return (
    <div>
      <Welcome name="Nishal" />
      <Welcome name="Reddy" />
      <Welcome name="Nishal" />
    </div>
  );
}

export default ComponentsExample;