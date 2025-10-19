import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <NavLink to={"/home"}> Home</NavLink>
    </nav>
  );
};

export default Navbar;
