import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import logo from "../assets/images/logo.png";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand fs-3" href="#">
          <img className="logo" src={logo} />
        </a>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active fs-3 mx-3" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fs-3 mx-3" href="#">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fs-3 mx-3" href="#">
                Gallery
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fs-3 mx-3" href="#">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
