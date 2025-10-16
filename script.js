const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureDisplay = document.getElementById("creature-display");
const placeholder = document.getElementById("placeholder");

const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureTypes = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const specialName = document.getElementById("special-name");
const specialDescription = document.getElementById("special-description");

const API_BASE_URL =
  "https://rpg-creature-api.freecodecamp.rocks/api/creature/";

const fetchCreature = async (searchTerm) => {
  const formattedSearchTerm = searchTerm.toLowerCase();

  try {
    const res = await fetch(
      `${API_BASE_URL}${encodeURIComponent(formattedSearchTerm)}`
    );
    if (!res.ok) {
      throw new Error("Creature not found");
    }
    const data = await res.json();
    displayCreature(data);
  } catch (error) {
    alert(error.message);
    placeholder.style.display = "block";
    creatureDisplay.style.display = "none";
  }
};

const displayCreature = (creature) => {
  const { height, id, name, special, stats, types, weight } = creature;

  creatureName.textContent = name;
  creatureId.textContent = `#${id}`;
  creatureWeight.textContent = `Weight: ${weight}`;
  creatureHeight.textContent = `Height: ${height}`;

  stats.forEach((stat) => {
    const { name, base_stat } = stat;
    if (name === "hp") {
      hp.textContent = base_stat;
    } else if (name === "attack") {
      attack.textContent = base_stat;
    } else if (name === "defense") {
      defense.textContent = base_stat;
    } else if (name === "special-attack") {
      specialAttack.textContent = base_stat;
    } else if (name === "special-defense") {
      specialDefense.textContent = base_stat;
    } else if (name === "speed") {
      speed.textContent = base_stat;
    }
  });

  specialName.textContent = special.name;
  specialDescription.textContent = special.description;

  while (creatureTypes.firstChild) {
    creatureTypes.removeChild(creatureTypes.firstChild);
  }

  types.forEach((type) => {
    creatureTypes.innerHTML += `<div class="type">${type.name}</div>`;

    const typeElement = creatureTypes.lastElementChild;

    const typeLower = type.name;
    if (typeLower === "fire") {
      typeElement.classList.add("type-fire");
    } else if (typeLower === "water") {
      typeElement.classList.add("type-water");
    } else if (typeLower === "rock") {
      typeElement.classList.add("type-rock");
    } else if (typeLower === "electric") {
      typeElement.classList.add("type-electric");
    } else if (typeLower === "grass") {
      typeElement.classList.add("type-grass");
    } else if (typeLower === "ice") {
      typeElement.classList.add("type-ice");
    } else if (typeLower === "ground") {
      typeElement.classList.add("type-ground");
    } else if (typeLower === "bug") {
      typeElement.classList.add("type-bug");
    } else if (typeLower === "dark") {
      typeElement.classList.add("type-dark");
    } else if (typeLower === "dragon") {
      typeElement.classList.add("type-dragon");
    } else if (typeLower === "fairy") {
      typeElement.classList.add("type-fairy");
    } else if (typeLower === "fighting") {
      typeElement.classList.add("type-fighting");
    } else if (typeLower === "flying") {
      typeElement.classList.add("type-flying");
    } else if (typeLower === "ghost") {
      typeElement.classList.add("type-ghost");
    } else if (typeLower === "normal") {
      typeElement.classList.add("type-normal");
    } else if (typeLower === "poison") {
      typeElement.classList.add("type-poison");
    } else if (typeLower === "psychic") {
      typeElement.classList.add("type-psychic");
    } else if (typeLower === "steel") {
      typeElement.classList.add("type-steel");
    }
  });

  placeholder.style.display = "none";
  creatureDisplay.style.display = "block";
};

searchButton.addEventListener("click", function () {
  const searchTerm = searchInput.value.trim();

  if (!searchTerm) {
    alert("Please enter a creature name or ID");
    return;
  }
  fetchCreature(searchTerm);
});

searchInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    searchButton.click();
  }
});
