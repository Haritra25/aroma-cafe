import React from "react";
import { SubHeading, MenuItem } from "../../components";
import { data, images } from "../../constants";
import "./SpecialMenu.css";

const SpecialMenu = () => (
  <div className="app__specialMenu flex__center section__padding" id="menu">
    <div className="app__specialMenu-title">
      {/* This will be targeted by the .app__specialMenu-title p selector */}
      <SubHeading title="Crafted With Flavor & Passion" />
      <h1 className="headtext__cormorant">Brew & Bite Specials</h1>
    </div>

    <div className="app__specialMenu-menu">
      {/* LEFT SIDE: Signature Brews */}
      <div className="app__specialMenu-menu_brews flex__center">
        <p className="app__specialMenu-menu_heading">Signature Brews</p>
        <div className="app__specialMenu_menu_items">
          {data.brews.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>

      {/* CENTER IMAGE */}
      <div className="app__specialMenu-menu_img">
        <img src={images.menu} alt="menu" />
      </div>

      {/* RIGHT SIDE: Cafe Treats */}
      <div className="app__specialMenu-menu_treats flex__center">
        <p className="app__specialMenu-menu_heading">Cafe Treats</p>
        <div className="app__specialMenu_menu_items">
          {data.treats.map((item, index) => (
            <MenuItem
              key={item.title + index}
              title={item.title}
              price={item.price}
              tags={item.tags}
            />
          ))}
        </div>
      </div>
    </div>

    <div style={{ marginTop: 20 }}>
      <button type="button" className="custom__button about__btn-brown">
        View Full Menu
      </button>
    </div>
  </div>
);

export default SpecialMenu;
