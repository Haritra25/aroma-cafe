import React from "react";
import images from "../../constants/images";

import "./Header.css";

const Header = () => {
  return (
    <div className="app__header app__wrapper section__padding" id="home">
      {/* LEFT SIDE CONTENT */}

      <div className="app__wrapper_info">
        <p className="p__cormorant">Taste The Art Of Coffee</p>

        <h1 className="app__header-h1">A Vintage Blend Of Taste & Comfort</h1>

        <p
          className="p__opensans"
          style={{ margin: "2rem 0", color: "#ffffff" }}
        >
          Inspired by classic café culture, Aroma Cafe offers rich flavors,
          handcrafted drinks, and a peaceful escape from the rush of everyday
          life.
        </p>

        <button type="button" className="custom__button">
          Explore Menu
        </button>
      </div>

      {/* RIGHT SIDE IMAGE */}

      <div className="app__wrapper_img">
        <img src={images.welcome} alt="Aroma Cafe" />
      </div>
    </div>
  );
};

export default Header;
