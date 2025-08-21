// ✅ Import default foods from Script.js
import { foods as defaultFoods } from "./Script.js";

const newValue = document.getElementById("item-session");
const categoryFilter = document.getElementById("categoryFilter");
const categoryPrice = document.getElementById("priceFilter");
const categoryRating = document.getElementById("ratingFilter");
const categorySort = document.getElementById("sortBy");
const searchBar = document.getElementById("search-bar");

// ✅ Get foods (default + localStorage)
function getFoods() {
    let storedFoods = JSON.parse(localStorage.getItem("foods")) || [];
    return [...defaultFoods, ...storedFoods];
  
}


// ✅ Render foods on UI
function renderFoods(list) {
    newValue.innerHTML = ""; 

    if (list.length === 0) {
        const noResult = document.createElement("div");
        noResult.classList.add("no-result");
        noResult.textContent = "No results found 😔";
        newValue.append(noResult);
        return;
    }

    list.forEach(food => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = food.image || food.images?.[0]; 
        img.alt = food.name;

        const nameDiv = document.createElement("div");
        nameDiv.classList.add("card-name");
        nameDiv.textContent = food.name;

        const priceDiv = document.createElement("div");
        priceDiv.classList.add("card-price");
        priceDiv.textContent = `$${food.price}`;

        const ratingDiv = document.createElement("div");
        ratingDiv.classList.add("card-rating");
        ratingDiv.textContent = `${food.rating || "4.5"} ⭐`;

        card.append(img, nameDiv, priceDiv, ratingDiv);

        // ✅ Save selected food for details page
        card.addEventListener("click", () => {
            localStorage.setItem("selectedFood", JSON.stringify(food));
            window.location.href = "details.html";
        });


        newValue.append(card);
    });
}

// ✅ Apply filters
function applyFilters() {
    let foods = getFoods(); 
    let filtered = [...foods];

    const searchText = searchBar.value.trim().toLowerCase();
    if (searchText) {
        filtered = filtered.filter(f =>
            f.name.toLowerCase().includes(searchText) ||
            f.category?.toLowerCase().includes(searchText)
        );
    }

    if (categoryFilter.value) {
        filtered = filtered.filter(f => f.category === categoryFilter.value);
    }

    if (categoryPrice.value) {
        const [min, max] = categoryPrice.value.split("-").map(Number);
        filtered = filtered.filter(f => f.price >= min && f.price <= max);
    }

    if (categoryRating.value) {
        filtered = filtered.filter(f => f.rating >= Number(categoryRating.value));
    }

    if (categorySort.value === "newest") {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (categorySort.value === "low-price") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (categorySort.value === "high-price") {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderFoods(filtered);
}

// ✅ Event listeners for filters
[searchBar, categoryFilter, categoryPrice, categoryRating, categorySort].forEach(el => {
    el.addEventListener("input", applyFilters);
});

// ✅ Initial render
renderFoods(getFoods());


