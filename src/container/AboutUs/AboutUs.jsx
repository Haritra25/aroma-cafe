import React from "react";
import { images } from "../../constants";
import "./AboutUs.css";

const AboutUs = () => (
  <div className="app__aboutus section__padding" id="about">
    <div className="app__aboutus-content flex__center">
      {/* LEFT SIDE: ABOUT */}
      <div className="app__aboutus-content_about">
        <h1 className="headtext__cormorant">Experience</h1>
        <p className="p__opensans">
          Aroma Cafe is where cozy vibes, handcrafted coffee, and delicious
          bites come together. From the first sip to the last conversation,
          every moment here is made to feel warm, relaxing, and unforgettable.
        </p>
        <button type="button" className="custom__button about__btn-brown">
          Know More
        </button>
      </div>

      {/* CENTER: VINTAGE COFFEE IMAGE */}
      <div className="app__aboutus-content_coffee flex__center">
        <img src={images.about} alt="vintage_coffee_pour" />
      </div>

      {/* RIGHT SIDE: HISTORY */}
      <div className="app__aboutus-content_history">
        <h1 className="headtext__cormorant">Bean To Brew</h1>
        <p className="p__opensans">
          What started as a small passion for coffee and vintage café culture
          turned into a space filled with flavor, comfort, and community. Aroma
          Cafe continues to serve moments worth sharing, one cup at a time.
        </p>
        <button type="button" className="custom__button about__btn-brown">
          Know More
        </button>
      </div>
    </div>
  </div>
);

export default AboutUs;
