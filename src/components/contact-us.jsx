import React from "react";
import form_left from "./media/pictures/form-left.png";
import form_right from "./media/pictures/form-right.png";

function Contact_us() {
    return(
        <div className="contact-us">
    <img src="{form_left}"/>
    <form>
        <p className="form-name">Связаться с нами</p>
        <br/>
        <label>Имя</label>
        <br/>
        <input placeholder="Иван Иванов"/>
        <br/>
        <label>Почта</label>
        <br/>
        <input placeholder="example@mail.ru"/>
        <br/>
        <label>Вид юр.лица</label>
        <br/>
        <select>
            <option>Да, мы компания</option>
            <option>Нет, мы не компания</option>
        </select>
        <br/>
        <label>Согласие на обработку данных</label>
        <br/>
        <input type="checkbox" className="checkbox"/>
        <br/>
        <button className="send-form">Отправить форму</button>

    </form>
    <img src="{form-right}"/>
</div>
    )
}

export default Contact_us;
