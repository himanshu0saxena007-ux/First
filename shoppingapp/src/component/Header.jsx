import React from "react";
import { Link } from "react-router-dom";

function Header({ title }) {
  return (
    <div>
      <ul className="nav nav-tabs">

        <li className="nav-item">
          <Link className="nav-link active" to="/">
            Web
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/">
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/todo">
            Todo
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/login">
            Login
          </Link>
        </li>

      </ul>

      <button>{title}</button>

    </div>
  );
}

export default Header;