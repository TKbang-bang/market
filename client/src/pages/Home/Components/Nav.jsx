import React from "react";
import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/create">Create product</NavLink>
        </li>

        <li>
          <NavLink to="/car">Car</NavLink>
        </li>

        <li>
          <NavLink to="/logs">Logs</NavLink>
        </li>

        <li>
          <NavLink to="/requests">Requests</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
