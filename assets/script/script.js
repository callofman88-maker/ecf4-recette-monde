const recipeContainer = document.getElementById("recipesContainer");
  const containBtn = document.getElementById("btnhere");
let  activeBtn = null;

async function getData() {
  const response = await fetch("/assets/data/recette.json");
   const { recipes } = await response.json();
    return recipes;
}

let  allRecipes = [];

async function init() {
  try {
    allRecipes = await getData();
    render(allRecipes);
    searchBar();
    displayAllIngredients(allRecipes);
  } catch (e) {
    console.error(e);
  }
}

function render(array) {
  recipeContainer.innerHTML = "";
  array.map((i) => {
    recipeContainer.innerHTML += `
    <article class="recipe-card">
      <h2>${i.name}</h2>
      <p><strong>Nombre de personnes :</strong> ${i.servings}</p>
      <ul>  
      ${i.ingredients.map((e) => `<li>${e.ingredient}</li>`).join("")}
      </ul>
      <button class="like-btn" data-name="${i.name}">
          ❤️ Favori
        </button>
    </article>
    `;
  });
}

function searchBar() {
  const search = document.getElementById("searchInput");
   search.addEventListener('input', Appfilter)
}

function Appfilter() {
    const search = document.getElementById("searchInput").value.toLowerCase();

  let filterd = allRecipes;

  if (search) {
       filterd = filterd.filter((i) => i.name.toLowerCase().includes(search));
  }

  if (activeBtn) {
    filterd = filterd.filter((i) =>
        i.ingredients.some((a) => a.ingredient.toLowerCase() === activeBtn)
    );
  }

  render(filterd)
}

function                        displayAllIngredients(array) {
  containBtn.innerHTML = "";
     const allIngredients = array.flatMap((i) =>
    i.ingredients.map((e) => e.ingredient.toLowerCase())
  );
  let list = new Set(allIngredients);

  list.forEach((e) => {
      const btn = document.createElement("button");
    btn.classList.add("ingredient-btn");
     btn.innerHTML = e;

    if (activeBtn === e) {
        btn.style.background = '#333'
          btn.style.color = '#ffffffff'
    }

    btn.addEventListener("click", () => {
        if (activeBtn === e) {
         activeBtn = null;
      } else {
         activeBtn = e;
      }
      Appfilter();
        displayAllIngredients(allRecipes);
    });

       containBtn.appendChild(btn);
  });
}

init();