import React from "react";

export default function ListRendering() {
  // eg1
  const fruits = ["apple", "banana", "Mango", "orange", "grapes"];
  //   eg2
  const user = [
    { id: 1, name: "kamal" },
    { id: 2, name: "naveen" },
    { id: 3, name: "rahul" },
  ];
  return (
    <div>
      {/* eg1 */}
      <h2>Fruits data</h2>
      <ul>
        {fruits.map((name,i) => (
          <li key={i}>{name}</li>
        ))}
      </ul>
      {/* eg2 */}
      <h2>user data</h2>
      {user.map((person) => (
        <h2 key={person.id}>{person.name}</h2>
      ))}
    </div>
  );
}
// person={id:1,name:"kamal"}

// console.log(person.name);
