import React, { useState } from "react";

export default function RegForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  console.log(formData);

  const handleChange = (e) => {
    const {name,value}=e.target
    setFormData({
      ...formData, // old  data
      [name]: value, // updated data
    //   [e.target.name]: e.target.value, // updated data
    });
  };
  return (
    <div>
      <h2>Multiple forms</h2>
      <input
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter a name"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter a email"
      />
      <input
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        placeholder="Enter a age"
      />
    </div>
  );
}
