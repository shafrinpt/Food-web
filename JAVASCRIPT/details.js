const foodDetails = document.getElementById("food-details");
const selectedFood = JSON.parse(localStorage.getItem("selectedFood"));

if (!selectedFood) {
    foodDetails.innerHTML = "<p>No food selected!</p>";
} else {
    const carousel = document.createElement("div");
    carousel.classList.add("food-sessions");

    const imageList = selectedFood.images || [selectedFood.image];

    // Create image elements
    imageList.forEach(imgSrc => {
        if (!imgSrc) return;
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = selectedFood.name;
        carousel.appendChild(img);
    });

    // Food info
    const info = document.createElement("div");
    info.classList.add("food-items");
    info.innerHTML = `
        <h2>${selectedFood.name}</h2>
        <p><strong>Price:</strong> $${selectedFood.price}</p>
        <p><strong>Rating:</strong> ${selectedFood.rating} ⭐</p>
        <p><strong>Description:</strong> ${selectedFood.description}</p>
        <p><strong>Ingredients:</strong> ${(selectedFood.ingredients || []).join(", ")}</p>
        <button id="orderBtn">Order Now</button>
    `;

    foodDetails.append(carousel, info);

    document.getElementById("orderBtn").onclick = () => {
        alert(`Ordering ${selectedFood.name}...`);
    };
}
