import React from "react";
import img1 from "./media/pictures/gallery1.png";
import img2 from "./media/pictures/gallery2.png";
import img3 from "./media/pictures/gallery3.png";
import img4 from "./media/pictures/gallery4.png";
import img5 from "./media/pictures/gallery5.png";
import img6 from "./media/pictures/gallery6.png";
import img7 from "./media/pictures/gallery7.png";

function Portfolio() {
    return(
        <div className="portfolio">
    <h1 className="our-portfolio">Наше портфолио</h1>
    <div className="portfolio-imgs">
        <img src="{img1}" className="img1"/>
        <img src="{img2}" className="img2"/>
        <img src="{img3}" className="img3"/>
        <img src="{img4}" className="img4"/>
        <img src="{img5}" className="img5"/>
        <img src="{img6}" className="img6"/>
        <img src="{img7}" className="end-img"/>
    </div>
</div>
    )
}

export default Portfolio;
