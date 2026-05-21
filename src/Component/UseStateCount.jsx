import React, { useState, useEffect } from "react";

export default function UseStateCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("hello");
  }, [count]);
  return (
    <div>
      <h2>Count:{count}</h2>
      <button onClick={() => setCount(count + 1)}>increment</button>
      <button onClick={() => setCount(count - 1)}>decrement</button>
      <button onClick={() => setCount(0)}>reset</button>
    </div>
  );
}
