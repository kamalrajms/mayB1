import React, { useState, useEffect } from "react";
import UseIdHook from "../Component/UseIdHook";
import UseParamHook from "../Component/UseParamHook";
import { useNavigate } from "react-router-dom";
import UseSearchParamHook from "../Component/UseSearchParamHook";
import Crud from "../Component/Crud";

export default function Home() {
  const [count, setCount] = useState(0);
  const page = useNavigate();

  useEffect(() => {
    if (count == 10) {
      page("/Contact");
    }
  }, [count]);
  return (
    <div>
      <h2>Home component</h2>
      <Crud/>
      <UseSearchParamHook />
      <h2>Conunt:{count}</h2>
      <button onClick={() => setCount(count + 1)}>increment {count}</button>
      <button onClick={() => page("/Contact")}>Move to contact</button>
      <UseParamHook />
      <UseIdHook />
      <UseIdHook />
    </div>
  );
}
