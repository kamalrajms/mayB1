import React from "react";
import { Link, Outlet } from "react-router-dom";
import Pagenation from "../Component/Pagenation";

export default function About() {
  return (
    <div>
      <Pagenation />
      <Outlet />
      <h2>About component</h2>
      <div className="sub-header">
        <Link to={"web"}>web development</Link>
        <Link to={"app"}>app development</Link>
      </div>
    </div>
  );
}
