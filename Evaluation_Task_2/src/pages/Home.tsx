import React from "react";
import { NavLink } from "react-router-dom";
function Home() {
  return (
    <>
      <li>
        <NavLink to="/login">Login</NavLink>
      </li>
      <li>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </li>
    </>
  );
}

export default Home;
