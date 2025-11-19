import React from "react";
import social_fc from "./media/icons/social-fb-ic.svg";
import social_vk from "./media/icons/social-vk-ic.svg";
import social_tt from "./media/icons/social-tiktok-ic.svg";
import social_inst from "./media/icons/social-inst-ic.svg";

function Social() {
    return(
        <div className="social">
    <a href="#" className="social-item">
        <img src="{social_fc}" alt="facebook" className="social-item-img"/>
    </a>

    <a href="#" className="social-item">
        <img src="{social_vk}" alt="vkontakte" className="social-item-img"/>
    </a>

    <a href="#" className="social-item">
        <img src="{social_tt}" alt="tiktok" className="social-item-img"/>
    </a>

    <a href="#" className="social-item">
        <img src="{social_inst}" alt="instagram" className="social-item-img"/>
    </a>
</div>
    )
}

export default Social;
