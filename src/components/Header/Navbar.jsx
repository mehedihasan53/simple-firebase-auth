import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="space-x-2.5 text-center text-2xl font-bold text-blue-500">
      <NavLink to={"/"}> Home</NavLink>
      <NavLink to={"/login"}>Login</NavLink>
    </nav>
  );
};

export default Navbar;
