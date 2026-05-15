import React from "react";
import "./Laurels.css";

import { images, data } from "../../constants";
import SubHeading from "../../components/SubHeading/SubHeading";

const AwardCard = ({ award: { imgUrl, title } }) => (
  <div className="app__laurels_awards-card">
    <img src={imgUrl} alt="experience_feature" />

    <div className="app__laurels_awards-card_content">
      <p className="p__cormorant">{title}</p>
    </div>
  </div>
);

const Laurels = () => (
  <div className="app__wrapper section__padding" id="laurels">
    {/* LEFT SIDE: Content */}
    <div className="app__wrapper_info">
      {/* Increased size is handled in the CSS below */}
      <SubHeading title="Why Choose Aroma Cafe" />
      <h1 className="headtext__cormorant">Our Special Experience</h1>

      <div className="app__laurels_awards">
        {data.awards.map((award, index) => (
          <AwardCard award={award} key={award.title + index} />
        ))}
      </div>
    </div>

    {/* RIGHT SIDE: Featured Image from image_84141f.jpg */}
    <div className="app__wrapper_img">
      <img src={images.laurels} alt="cafe_experience_img" />
    </div>
  </div>
);

export default Laurels;
