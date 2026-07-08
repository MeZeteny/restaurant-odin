function loadAbout() {
    const content = document.getElementById("content");

    const aboutTitle = document.createElement("h1");
    aboutTitle.setAttribute("id", "about-title");
    aboutTitle.innerHTML = "About us";
    content.appendChild(aboutTitle);

    const aboutContainer = document.createElement("div");
    aboutContainer.setAttribute("id", "about-container");
    content.appendChild(aboutContainer);

    const aboutCard = document.createElement("div");
    aboutCard.setAttribute("class", "about-card");
    aboutContainer.appendChild(aboutCard);

    const aboutCardTitle = document.createElement("h2");
    aboutCardTitle.setAttribute("class", "about-card-title");
    aboutCardTitle.innerHTML = "Hi, thanks for checking out my work :)";
    aboutCard.appendChild(aboutCardTitle);
}

export { loadAbout }