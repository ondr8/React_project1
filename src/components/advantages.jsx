import React from "react";
import Section3 from "./media/pictures/3rd-section-img.png"

function Advantages() {
    return(
        <div className="advantages">
    <div className="advantages-content">
        <h2 className="advantages-title">Современный дизайн</h2>
        <p className="advantages-text">
            Разрушаем стереотипы, делаем крутой дизайн и создаем ШЕДЕВРЫ
        </p>
        <img src="{Section3}" alt="advantages-img" className="advantages-img"/>
    </div>

    <div className="advantages-background">
        <p className="adv-bg-text">Наша фишка</p>
    </div>
</div>
    )
}

export default Advantages;
