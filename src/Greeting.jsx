import React from "react";

export default function Greeting(props) {
  return (
    <div className="greeting">
      {/* Declearing a Props */}
      <h2>
        Greeting....!---{props.name} is {props.second}
      </h2>
      <h2>Greeting....!2</h2>
      <h2>Greeting....!3</h2>
      <h2>Greeting....!4</h2>
      <h2>Greeting....!5</h2>
    </div>
  );
}
