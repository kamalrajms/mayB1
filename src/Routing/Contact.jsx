import React from "react";
import APIintegration from "../Component/APIintegration";
import useCount from "../Component/useCount";

export default function Contact() {
  const { count, increment, decrement, reset } = useCount(10);
  return (
    <div>
      <h2>Contact component</h2>
      <h2>custom count:{count}</h2>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
      <APIintegration />
    </div>
  );
}
