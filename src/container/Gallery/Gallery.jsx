import React from "react";
import { BsInstagram } from "react-icons/bs";

import { SubHeading } from "../../components";
import { images } from "../../constants";
import "./Gallery.css";

const Gallery = () => {
  const scrollRef = React.useRef(null);

  return (
    <div className="app__gallery app__bg flex__center" id="gallery">
      <div className="app__gallery-content">
        <SubHeading title="Glimpse of Aroma" />
        <h1 className="headtext__cormorant">Barista's Lens</h1>
        <p className="p__opensans" style={{ marginTop: "2rem" }}>
          Step into the world of Aroma. From the steam of a fresh pour-over to
          the quiet corners of our vintage lounge, every frame tells a story of
          craft and community.
        </p>
      </div>

      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {[
            images.gallery01,
            images.gallery02,
            images.gallery03,
            images.gallery04,
          ].map((image, index) => (
            <div
              className="app__gallery-images_card flex__center"
              key={`gallery_image-${index + 1}`}
            >
              <img src={image} alt="gallery_image" />
              <BsInstagram className="gallery__image-icon" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
