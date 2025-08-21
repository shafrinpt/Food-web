import { foods } from "./Script.js";


const newValue = document.getElementById("item-session");

// newValue.innerHTML = foods
//     .slice(0, 3) // take only the first 4 items
//     .map(food => {
//         return `
//             <div class="card">
                
//                 <img src="${food.images[0]}" alt="${food.name}">
//                 <h4>${food.name}</h4>
//                 <p class="price">${food.price}</p>
//                 <p class="rating">⭐${food.rating}</p>
//             </div>
//         `;
//     }).join("");

foods.slice(0,3).forEach(food =>{
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img")
    img.src = food.images[0];
    img.alt = food.name

    const nameDiv = document.createElement("div")
    nameDiv.classList.add("card-name")
    nameDiv.textContent = food.name;

    const priceDiv = document.createElement("div")
    priceDiv.classList.add("card-price")
    priceDiv.textContent = `$${food.price}`;

    const ratingDiv = document.createElement("div");
    ratingDiv.classList.add("card-rating")
    ratingDiv.textContent = ` ${food.rating} ⭐`


    card.append(img,nameDiv,priceDiv,ratingDiv);
    newValue.append(card)
})

