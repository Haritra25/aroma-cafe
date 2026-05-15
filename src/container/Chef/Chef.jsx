import React from "react";

import { SubHeading } from "../../components";
import { images } from "../../constants";
import "./Chef.css";

const Chef = () => (
  /* The app__bg class now handles our vintage brown gradient */
  <div className="app__bg app__wrapper section__padding">
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img src={images.chef} alt="barista_image" />
    </div>

    <div className="app__wrapper_info">
      <SubHeading title="Barista's Note" />
      <h1 className="headtext__cormorant">Comfort In Every Sip</h1>

      <div className="app__chef-content">
        <div className="app__chef-content_quote">
          <img src={images.quote} alt="quote_image" />
          <p className="p__opensans">
            Coffee is more than just a drink; it's a moment of clarity in a busy
            world.
          </p>
        </div>
        <p className="p__opensans">
          At Aroma Cafe, we believe the perfect brew starts with the soul of the
          bean. Every roast is a story, and every cup is a conversation. We
          invite you to slow down, breathe in the aroma, and find your comfort
          here with us.
        </p>
      </div>
    </div>
  </div>
);

export default Chef;
