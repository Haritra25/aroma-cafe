import React from "react";
import {
  FaHome,
  FaInfoCircle,
  FaUtensils,
  FaAward,
  FaPhoneAlt,
} from "react-icons/fa";

import images from "../../constants/images";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="app__navbar">
      {/* LOGO */}
      <div className="app__navbar-logo">
        <img src={images.aroma} alt="logo" />
      </div>

      {/* NAV ICONS */}
      <ul className="app__navbar-links">
        <li>
          <a href="#home">
            <FaHome />
          </a>
        </li>
        <li>
          <a href="#about">
            <FaInfoCircle />
          </a>
        </li>
        <li>
          <a href="#menu">
            <FaUtensils />
          </a>
        </li>
        <li>
          <a href="#awards">
            <FaAward />
          </a>
        </li>
        <li>
          <a href="#contact">
            <FaPhoneAlt />
          </a>
        </li>
      </ul>

      {/* RIGHT SIDE */}
      <div className="app__navbar-login">
        {/* Added custom class 'login__link-large' */}
        <a href="#login" className="login__link-large">
          Log In / Registration
        </a>

        <div />

        <a href="/" className="book-table__link">
          Book Table
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
