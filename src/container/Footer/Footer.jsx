import React from "react";
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiPhone,
  FiMail,
} from "react-icons/fi";

import { Newsletter } from "../../components";
import { images } from "../../constants";

import "./Footer.css";

const Footer = () => (
  <div className="app__footer section__padding" id="login">
    <Newsletter />

    <div className="app__footer-links">
      {/* CONTACT */}
      <div className="app__footer-links_contact">
        <h1 className="app__footer-headtext">Contact Us</h1>

        <div className="footer__line"></div>

        <p className="p__opensans">
          Aroma Vintage Cafe,
          <br />
          Beach Road, Besant Nagar,
          <br />
          Chennai, Tamil Nadu, India
        </p>

        <div className="footer__contact-item">
          <FiPhone />
          <p className="p__opensans">+91 9876543210</p>
        </div>

        <div className="footer__contact-item">
          <FiMail />
          <p className="p__opensans">aroma21@vintagecafe.in</p>
        </div>
      </div>

      {/* LOGO */}
      <div className="app__footer-links_logo">
        <img src={images.aroma} alt="footer_logo" />

        <p className="p__opensans footer__quote">
          "The best way to find yourself is to lose yourself in the service of
          others."
        </p>

        <div className="app__footer-links_icons">
          <div className="icon__circle">
            <FiFacebook />
          </div>

          <div className="icon__circle">
            <FiTwitter />
          </div>

          <div className="icon__circle">
            <FiInstagram />
          </div>
        </div>
      </div>

      {/* WORKING HOURS */}
      <div className="app__footer-links_work">
        <h1 className="app__footer-headtext">Working Hours</h1>

        <div className="footer__line"></div>

        <div className="footer__hours">
          <p className="p__opensans">
            Monday - Friday:
            <br />
            <span>7:00 am - 11:00 pm</span>
          </p>

          <p className="p__opensans">
            Saturday - Sunday:
            <br />
            <span>9:00 am - 12:00 am</span>
          </p>
        </div>
      </div>
    </div>

    <div className="footer__copyright">
      <div className="footer__bottom-line"></div>

      <p className="p__opensans">
        © 2024 Aroma Vintage Cafe. All Rights Reserved.
      </p>
    </div>
  </div>
);

export default Footer;
