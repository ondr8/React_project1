import React from 'react';
import {Menu} from './Menu';
import {HelloWorld} from './HelloWorld';
import Nav_menu from "./components/nav-menu";
import Social from "./components/social";
import Header from "./components/header";
import About from "./components/about";
import Advantages from "./components/advantages";
import Photography from './components/photography';
import Portfolio from "./components/portfolio";
import Contact_us from "./components/contact-us";


function App() {
  return (
    <>
    <Nav_menu />
    <Social />
    <Header />
    <About />
    <Advantages />
    <Photography />
    <Portfolio />
    <Contact_us />
    </>
  );
}

export default App;