import React, { useState, useEffect } from "react";

export default function UseEffectHook() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(0);

  useEffect(() => {
    console.log("component mounted!!!");
  }, [count]);

  useEffect(() => {
    console.log(`Count changes to : ${count},${num}`);
  }, [count, num]);
  return (
    <div>
      <h2>UseEffect hook</h2>
      <h2>
        Count incerment:{count},count decrement={num}
      </h2>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <button onClick={() => setNum(num - 1)}>decrement</button>
    </div>
  );
}
