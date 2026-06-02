import React from "react";
import { useSearchParams } from "react-router-dom";

export default function UseSearchParamHook() {
  const [searchParam, setSearchParam] = useSearchParams();

  const handleClick = () => {
    setSearchParam({ category: "lap", price: "50000" });
  };
  return (
    <div>
      <h2>useSearchParam</h2>
      <button onClick={handleClick}>change Filters</button>
    </div>
  );
}
