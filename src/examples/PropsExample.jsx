// src/examples/PropsExample.jsx
import React from "react";

function Person(props) {
  return (
    <div>
      <h3 style={{ color: "#0a0000" }}>Name: {props.name}</h3>
      <h3 style={{ color: "#0d0000" }}>Age: {props.age}</h3>
    </div>
  );
}

function PropsExample() {
  return <Person name="Nishal" age={18} />;
}

export default PropsExample;