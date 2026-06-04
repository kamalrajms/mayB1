import React, { useState, useEffect } from "react";

export default function Crud() {
  const [user, setUser] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
      });
  }, []);

  const additem = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (name && email) {
      fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
        }),
        headers: {
          "content-Type": "application/json;charset=UTF-8",
        },
      })
        //   Api=[{name:"",emai:""}]    raw
        .then((res) => res.json())
        //   Api=[{name:"",emai:""}]    key:value
        .then((data) => {
          const newUser = { ...data, id: user.length + 1 };
          //   Api=[{name:"",emai:"",id:11}]    key:value
          setUser([...user, newUser]);
          // setUser([...{1}{2},..{10}},    +   {11}])
          setName("");
          setEmail("");
        });
    }
  };
  const handleDelete = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        setUser((user) => {
          // user=[{1},{2},{3}....]
          return user.filter((person) => person.id !== id);
        });
      });
  };
  return (
    <div>
      <h2>User table</h2>
      <table>
        <thead>
          <tr>
            <td>s.no</td>
            <td>name</td>
            <td>email</td>
            <td>option</td>
          </tr>
        </thead>
        <tbody>
          {user.map((person) => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>{person.name}</td>
              <td>{person.email}</td>
              <td>
                <button onClick={() => handleDelete(person.id)}>delete</button>
              </td>
            </tr>
          ))}
          <tr>
            <td></td>
            <td>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </td>
            <td>
              <button onClick={additem}>Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
