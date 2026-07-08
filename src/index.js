import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

import "./styles.css";

const content = document.getElementById("content"); 
const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const aboutBtn = document.getElementById("about-btn");

homeBtn.addEventListener("click", () => {
    content.replaceChildren();
    loadHome();
});

menuBtn.addEventListener("click", () => {
    content.replaceChildren();
    loadMenu();
});

aboutBtn.addEventListener("click", () => {
    content.replaceChildren();
    loadAbout();
});

loadHome();