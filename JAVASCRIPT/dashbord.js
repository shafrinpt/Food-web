const form = document.getElementById("form-session");
const foodList = document.getElementById("food-list");

let editIndex = null; //To track which food is being edited

// ✅ Get foods from localStorage
function getFoods() {
  return JSON.parse(localStorage.getItem("foods")) || [];
}

// ✅ Save foods to localStorage
function saveFoods(foods) {
  localStorage.setItem("foods", JSON.stringify(foods));
}

// ✅ Render foods inside #food-list
function renderFoods() {
  const foods = getFoods();
  foodList.innerHTML = "";

  if (foods.length === 0) {
    foodList.innerHTML = `<p>No foods added yet.</p>`;
    return;
  }

  foods.forEach((food, index) => {
    const card = document.createElement("div");
    card.classList.add("food-card");
    card.innerHTML = `
      <img src="${food.image}" alt="${food.name}" width="120" height="90" />
      <h3>${food.name}</h3>
      <p><b>Category:</b> ${food.category}</p>
      <p><b>Price:</b> $${food.price}</p>
      <p>${food.description || "No description"}  </p>
      <button onclick="editFood(${index})">✏️ Edit</button>
      <button onclick="deleteFood(${index})">🗑️ Delete</button>
    `;
    foodList.appendChild(card);
  });
}

// ✅ Handle form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("foodName").value.trim();
  const category = document.getElementById("category").value;
  const price = Number(document.getElementById("price").value);
  const description = document.getElementById("description").value.trim();
  const imageInput = document.getElementById("image");

  const foods = getFoods();

  if (editIndex !== null) {
    // 🔹 Edit existing food
    if (imageInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (event) {
        foods[editIndex] = {
          ...foods[editIndex],
          name,
          category,
          price,
          description,
          image: event.target.result,
        };
        saveFoods(foods);
      
        alert("✅ Food updated successfully!");
        form.reset();
        editIndex = null;
        renderFoods();
      };
      reader.readAsDataURL(imageInput.files[0]);
    } else {
      // If no new image uploaded, keep old image
      foods[editIndex] = {
        ...foods[editIndex],
        name,
        category,
        price,
        description,
      };
      saveFoods(foods);
      alert("✅ Food updated successfully!");
      form.reset();
      editIndex = null;
      renderFoods();
    }
  } else {
    // 🔹 Add new food
    if (!imageInput.files[0]) {
      alert("Please upload an image!");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const newFood = {
        id: Date.now(),
        name,
        category,
        price,
        description,
        image: event.target.result,
        rating: 0,
        date: new Date().toISOString(),
      };

      foods.push(newFood);
      saveFoods(foods);

      alert("✅ Food added successfully!");
      form.reset();
      renderFoods();
    };
    reader.readAsDataURL(imageInput.files[0]);
  }
});

// ✅ Delete food
window.deleteFood = function (index) {
  const foods = getFoods();
  foods.splice(index, 1);
  saveFoods(foods);
  renderFoods();
};

// ✅ Edit food (load data into form)
window.editFood = function (index) {
  const foods = getFoods();
  const food = foods[index];

  document.getElementById("foodName").value = food.name;
  document.getElementById("category").value = food.category;
  document.getElementById("price").value = food.price;
  document.getElementById("description").value = food.description;

  editIndex = index; // Mark which food is being edited
  alert("✏️ Now editing this food item. Update details and click 'Add Food' to save changes.");
};

// ✅ Initial render
renderFoods();
