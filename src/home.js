function loadHome() {
    const content = document.getElementById("content");
    const hero = document.createElement("div");
    hero.setAttribute("id", "hero");
    const open = document.createElement("div");
    open.setAttribute("id", "open");

    const title = document.createElement("h1");
    title.textContent = "Welcome to Fancy Land";

    const subtitle = document.createElement("h2");
    subtitle.textContent = "Where the food just lands on your plate";

    const openHours = document.createElement("p");
    openHours.textContent = "We are open 24/7 365! Come on in!";

    content.appendChild(hero);
    content.appendChild(open);

    open.appendChild(openHours);
    
    hero.appendChild(title);
    hero.appendChild(subtitle);
}

export { loadHome };