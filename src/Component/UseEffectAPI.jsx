import React, { useState, useEffect } from "react";

export default function UseEffectAPI() {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //fetch, axios
    fetch("https://jsonplaceholder.typicode.com/users")
      // api=[{id:1},{id:2},{id:3}...]                string formate
      .then((res) => res.json())
      // api=[{id:1},{id:2},{id:3}...]                keys and value pare formate
      .then((data) => {
        setUser(data);
      });
  }, []);
  console.log(user);

  return (
    <div>
      <h1>hello</h1>
      {/* user=[{id:1},{id:2},{id:3}...]                keys and value pare formate */}
      {user.map((user, ind) => (
        <div key={ind}>
          {user.name}--{user.email}
        </div>
      ))}
    </div>
  );
}
