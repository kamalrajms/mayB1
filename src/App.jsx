import React, { useContext, createContext, useState } from "react";
import Greeting from "./Greeting";
import Destructuring from "./Destructuring";
import ExternalStyle from "./ExternalStyle";
import ModuleStyle from "./ModuleStyle";
import ObjectStyle from "./ObjectStyle";
import Conditional from "./Component/Conditional";
import ListRendering from "./Component/ListRendering";
import UseStateCount from "./Component/UseStateCount";
import DarkMood from "./Component/DarkMood";
import Field from "./Component/Field";
import RegForm from "./Component/RegForm";
import ConditionalForm from "./Component/ConditionalForm";
import UseEffectHook from "./Component/UseEffectHook";
import Timer from "./Component/Timer";
import StopWatch from "./Component/StopWatch";
import UseEffectAPI from "./Component/UseEffectAPI";
import UseRefHook from "./Component/UseRefHook";
import First from "./Context/First";
import ContextForm from "./Context/ContextForm";
import UseReducerHook from "./Component/UseReducerHook";
import UseReducerHookForm from "./Component/UseReducerHookForm";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Routing/Home";
import About from "./Routing/About";
import Service from "./Routing/Service";
import Contact from "./Routing/Contact";
import WebDev from "./Routing/WebDev";
import ApDev from "./Routing/ApDev";
import BlogDetailes from "./Component/BlogDetailes";

export const Pass = createContext();

export default function App() {
  const name1 = "Chandru";
  const job1 = "Photographer";
  const place1 = "salem";

  const name2 = "Anas";
  const job2 = "Data Analyst";
  const place2 = "karur";

  const name3 = "naveen";
  const job3 = "SAP";
  const place3 = "Madurai";

  const [mode, setMode] = useState("light");
  const data = { name: "naveen" };

  const display = false;
  return (
    <>
      {display && (
        <div>
          <UseReducerHookForm />
          <UseReducerHook />
          <div style={{ padding: "20px", border: "2px solid #333" }}>
            <Pass.Provider value={{ mode, setMode, data }}>
              <ContextForm />
            </Pass.Provider>
          </div>
          <div style={{ padding: "20px", border: "2px solid #333" }}>
            <h2>App component--{name1}</h2>
            <Pass.Provider value={name1}>
              <First />
            </Pass.Provider>
          </div>
          <UseRefHook />
          <UseEffectAPI />
          <StopWatch />
          <Timer />
          <UseEffectHook />
          <ConditionalForm />
          <RegForm />
          <Field />
          <DarkMood />
          <UseStateCount />
          <ListRendering />
          <Conditional />
          <ObjectStyle />
          <ModuleStyle />
          <ExternalStyle />
          <h1
            style={{ padding: "20px", backgroundColor: "red", color: "#fff" }}
          >
            hello world
          </h1>
          <Destructuring name={name1} job={job1} place={place1} />
          <Destructuring name={name2} job={job2} place={place2} />
          <Destructuring name={name3} job={job3} place={place3} />

          <Greeting name={name} second={job1} />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio in
            consequatur eius, laboriosam labore molestias similique debitis
            cumque ex reprehenderit, ducimus nulla quam itaque, fugiat
            voluptatibus soluta quisquam rerum corrupti.
          </p>
        </div>
      )}
      <BrowserRouter>
        <div className="header">
          <Link to={"/Home"}>Home</Link>
          <Link to={"/About"}>About</Link>
          <Link to={"/"}>Service</Link>
          <Link to={"/Contact"}>Contact</Link>
        </div>

        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/About" element={<About />} >
            <Route path="web" element={<WebDev/>}/>
            <Route path="app" element={<ApDev/>}/>
          </Route>
          <Route path="/" element={<Service />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/blogs/:id" element={<BlogDetailes/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}
