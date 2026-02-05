// Original recipes array (DO NOT MODIFY)
const recipes = [
  { name: "Pasta", difficulty: "Easy", time: 20 },
  { name: "Burger", difficulty: "Easy", time: 15 },
  { name: "Biryani", difficulty: "Hard", time: 60 },
  { name: "Salad", difficulty: "Easy", time: 10 },
  { name: "Pizza", difficulty: "Medium", time: 40 },
  { name: "Soup", difficulty: "Medium", time: 25 }
];

// State
let currentFilter = "ALL";
let currentSort = "NAME";

// Display function
function displayRecipes(list) {
  const container = document.getElementById("recipe-list");
  container.innerHTML = "";

  list.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <h4>${recipe.name}</h4>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;
    container.appendChild(card);
  });
}

// Pure filter function
function filterRecipes(recipes, filter) {
  if (filter === "EASY") {
    return recipes.filter(r => r.difficulty === "Easy");
  }
  if (filter === "MEDIUM") {
    return recipes.filter(r => r.difficulty === "Medium");
  }
  if (filter === "HARD") {
    return recipes.filter(r => r.difficulty === "Hard");
  }
  if (filter === "QUICK") {
    return recipes.filter(r => r.time < 30);
  }
  return recipes;
}

// Pure sort function
function sortRecipes(recipes, sortType) {
  const sorted = [...recipes];

  if (sortType === "NAME") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortType === "TIME") {
    sorted.sort((a, b) => a.time - b.time);
  }

  return sorted;
}

// Central update function
function updateDisplay() {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  displayRecipes(sorted);
}

// Filter buttons
document.getElementById("filter-all").onclick = () => {
  currentFilter = "ALL";
  updateDisplay();
};

document.getElementById("filter-easy").onclick = () => {
  currentFilter = "EASY";
  updateDisplay();
};

document.getElementById("filter-medium").onclick = () => {
  currentFilter = "MEDIUM";
  updateDisplay();
};

document.getElementById("filter-hard").onclick = () => {
  currentFilter = "HARD";
  updateDisplay();
};

document.getElementById("filter-quick").onclick = () => {
  currentFilter = "QUICK";
  updateDisplay();
};

// Sort buttons
document.getElementById("sort-name").onclick = () => {
  currentSort = "NAME";
  updateDisplay();
};

document.getElementById("sort-time").onclick = () => {
  currentSort = "TIME";
  updateDisplay();
};

// Initial display
updateDisplay();
