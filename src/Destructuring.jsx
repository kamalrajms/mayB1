import React from "react";

export default function Destructuring({ name, job, place }) {
  return (
    <div className="destructuring">
      {/* Destructuring */}
      <h3>name:{name}</h3>
      <h3>job:{job}</h3>
      <h3>Place:{place}</h3>

    </div>
    
  );
}
