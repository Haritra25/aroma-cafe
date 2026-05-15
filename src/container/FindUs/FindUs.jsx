import React from "react";

import { SubHeading } from "../../components";
import { images } from "../../constants";

const FindUs = () => (
  <div
    className="app__wrapper section__padding"
    id="contact"
    style={{
      background: "#000000",
      minHeight: "120vh",
      paddingTop: "8rem",
      paddingBottom: "8rem",
      width: "100%",
    }}
  >
    <div className="app__wrapper_info">
      <SubHeading title="Visit Aroma Cafe" />

      <h1
        className="headtext__cormorant"
        style={{
          marginBottom: "3rem",
          color: "#F5E6D3",
        }}
      >
        Find Us
      </h1>

      <div className="app__wrapper-content">
        <p
          className="p__opensans"
          style={{
            color: "#E6D5C3",
            fontSize: "18px",
            lineHeight: "32px",
          }}
        >
          Aroma Cafe, Beach Road, Besant Nagar, Chennai, Tamil Nadu
        </p>

        <p
          className="p__cormorant"
          style={{
            color: "#C89B6D",
            margin: "2rem 0",
            fontSize: "32px",
          }}
        >
          Opening Hours
        </p>

        <p
          className="p__opensans"
          style={{ color: "#F5E6D3", fontSize: "18px" }}
        >
          Mon - Fri: 7:00 am - 11:00 pm
        </p>

        <p
          className="p__opensans"
          style={{ color: "#F5E6D3", fontSize: "18px" }}
        >
          Sat - Sun: 9:00 am - 12:00 am
        </p>
      </div>

      <button
        type="button"
        className="custom__button"
        style={{
          marginTop: "2rem",
          background: "#8B5E3C",
          color: "#FFF4E0",
          border: "none",
        }}
      >
        Visit Us
      </button>
    </div>

    <div className="app__wrapper_img">
      <img
        src={images.findus}
        alt="findus_img"
        style={{
          borderRadius: "20px",
          border: "4px solid #8B5E3C",
        }}
      />
    </div>
  </div>
);

export default FindUs;
