import React from "react";

export default function Conditional() {
  const user = false;
  return (
    <div>
      <h2>Conditional rendering</h2>
      {user ? <p>welcome back...</p> : <p>please login...!</p>}
      <h2>Logical operator</h2>
      {user && (
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
          odio maxime autem eos sint? Fugiat cum, quo quod possimus, eius autem
          enim dolorum distinctio numquam incidunt repellendus quidem facere ab!
        </p>
      )}
    </div>
  );
}
