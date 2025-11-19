import React from "react";
import logo1 from "./media/icons/site-logo.svg";
import section2 from "./media/icons/section2-ic.svg";
import section3 from "./media/icons/section3-ic.svg";
import section4 from "./media/icons/section4-ic.svg";
import section5 from "./media/icons/section5-ic.svg";
import section6 from "./media/icons/section6-ic.svg";

function Nav_menu() {
    return(
        <div className="nav-menu">
    <a href="#" className="menu-item logo">
        <img src="{logo1}" alt="logo" className="logo-img"/>
    </a>

    <a href="#" className="menu-item">
        <img src="{section2}" alt="about" className="item-img"/>
    </a>

    <a href="#" className="menu-item">
        <img src="{section3}" alt="feature" className="item-img"/>
    </a>

    <a href="#" className="menu-item">
        <img src="{section4}" alt="photographer" className="item-img"/>
    </a>

    <a href="#" className="menu-item">
        <img src="{section5}" alt="portfolio" className="item-img"/>
    </a>

    <a href="#" className="menu-item">
        <img src="{section6}" alt="contact" className="item-img"/>
    </a>
</div>
    )
}

export default Nav_menu;
