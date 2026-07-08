import placeHolder from "./restaurant.jpg"

function loadMenu() {
    const content = document.getElementById("content");
    const gallery = document.createElement("div");
    gallery.setAttribute("id", "gallery");

    const menuTitle = document.createElement("h1");
    menuTitle.setAttribute("id", "menu-title");
    menuTitle.innerHTML = "Menu";

    const meals = [
        {
            name: "Pancakes",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        },
        {
            name: "Pancakes2",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        },
        {
            name: "Pancakes3",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        },
        {
            name: "Pancakes4",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        },
        /*
        {
            name: "Pancakes5",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        },
        {
            name: "Pancakes6",
            desc: "They are tasty",
            price: 100,
            image: placeHolder
        }
        */
    ]

    meals.forEach(meal => {
        const card = document.createElement("div");
        card.setAttribute("class", "food-card");

        const foodTitle = document.createElement("div");
        foodTitle.setAttribute("class", "food-title");
        foodTitle.innerHTML = meal.name;

        const foodDescription = document.createElement("div");
        foodDescription.setAttribute("class", "food-desc");
        foodDescription.innerHTML = meal.desc;

        const foodPrice = document.createElement("div");
        foodPrice.setAttribute("class", "food-price");
        foodPrice.innerHTML = meal.price;

        const foodImg = document.createElement("img");
        foodImg.setAttribute("class", "food-img");
        foodImg.src = meal.image;

        gallery.appendChild(card);
        card.appendChild(foodTitle);
        card.appendChild(foodDescription);
        card.appendChild(foodPrice);
        card.appendChild(foodImg);
    });

    content.appendChild(menuTitle);
    content.appendChild(gallery);
}

export { loadMenu }