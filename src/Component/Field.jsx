import React, { useState } from "react";

export default function Field() {
  const [name, setName] = useState("");
  const [Check, setCheck] = useState(true);
  console.log(Check);

  return (
    <div>
      <nav>
        <label htmlFor="">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </nav>

      <nav>
        <input
          type="checkbox"
          checked={Check}
          onChange={(e) => setCheck(e.target.checked)}
        />
        <label>Check box</label>
      </nav>

      {/* <select name="" id="">
            <option value="apple">apple</option>
            <option value="react">orange</option>
            <option value="banana">banana</option>
        </select> */}
    </div>
  );
}
