import React from "react";

import SubHeading from "../SubHeading/SubHeading";
import "./Newsletter.css";

const Newsletter = () => (
  <div className="app__newsletter">
    <div className="app__newsletter-content">
      <p className="app__newsletter-subheading">Newsletter</p>

      <h1 className="app__newsletter-heading">Subscribe To Our Newsletter</h1>

      <div className="app__newsletter-inputs">
        <input type="email" placeholder="Enter your email address" />

        <button type="button">Subscribe</button>
      </div>
    </div>
  </div>
);

export default Newsletter;
