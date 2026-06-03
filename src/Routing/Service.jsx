import React from "react";
import useAPI from "../Component/useAPI";

export default function Service() {
  const {
    data: user,
    error,
    loading,
  } = useAPI("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>loading user...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  return (
    <div>
      <h2>Service component</h2>
      {user.map((person) => (
        <div
          key={person.id}
          style={{ padding: "20px", border: "2ps solid black" }}
        >
          <h1>{person.name}</h1>
          <h3>{person.email}</h3>
        </div>
      ))}
    </div>
  );
}
