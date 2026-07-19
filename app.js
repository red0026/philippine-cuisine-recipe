const recipes = {
    adobo: {
        name: "Chicken Adobo",
        time: "40 mins",
        difficulty: "Easy",

        ingredients: [
            { name: "Chicken", quantity: "1 kg" },
            { name: "Soy Sauce", quantity: "1/2 cup" },
            { name: "Vinegar", quantity: "1/2 cup" },
            { name: "Oil", quantity: "2 tbsp" },
            { name: "Garlic", quantity: "6 cloves" },
            { name: "Bay Leaves", quantity: "2-3 pcs" },
            { name: "Black Peppercorns", quantity: "1 pack" },
            { name: "Water", quantity: "1 cup" }
        ],
        cooking: "Marinate 1 kg of chicken with ½ cup soy sauce and 6 crushed garlic cloves for about 30 minutes (optional). Heat 2 tablespoons of oil in a pan and brown the chicken on both sides. Pour in the marinade, add ½ cup vinegar, 1 cup water, 2–3 bay leaves, and 1 teaspoon whole black peppercorns. Do not stir immediately after adding the vinegar; instead, bring it to a boil, then reduce the heat, cover, and simmer for 30–40 minutes until the chicken is tender. Taste the sauce and adjust by adding a little sugar if it is too sour or a little water if it is too salty. Simmer uncovered for a few more minutes if you prefer a thicker sauce, then serve hot with steamed rice."
    },

    sinigang: {
        name: "Pork Sinigang",
        time: "1 hour 20 minutes",
        difficulty: "Medium",

        ingredients: [
            { name: "Pork", quantity: "1 kg" },
            { name: "Gabi", quantity: "2 pcs" },
            { name: "Tamarind or Sinigang Mix", quantity: "1/4 kg or 1 pcs mix" },
            { name: "Onion", quantity: "1 pcs" },
            { name: "Labanos", quantity: "1 pc" },
            { name: "Eggplant", quantity: "1 pc" },
            { name: "Okra", quantity: "6 pcs" },
            { name: "Sitaw", quantity: "10 pcs" },
            { name: "Kangkong", quantity: "1 bunch" },
            { name: "Tomatoes", quantity: "2 pcs" },
            { name: "Water", quantity: " 8 cups" }
        ],
        cooking: "Place 1 kg of pork belly or ribs in a pot with 8 cups of water and bring to a boil, removing any foam that rises to the surface. Add 1 quartered onion and 2 quartered tomatoes, then simmer for 45–60 minutes until the pork is tender. Add sliced radish, sliced eggplant, and okra, cooking for about 5–7 minutes before stirring in 1 packet of tamarind soup mix until dissolved. Season with fish sauce, salt, and pepper to taste, then add a bunch of kangkong and cook for another 1–2 minutes. Serve the sinigang hot with steamed rice for a comforting and flavorful meal."
    }
};

function modal (recipeName){
    document.querySelector(".modal-overlay").style.display="flex"

    const r = recipes[recipeName];

    let rows = "";

for (const ingredient of r.ingredients) {
    rows += `
        <tr>
            <td>${ingredient.name}</td>
            <td>${ingredient.quantity}</td>
        </tr>
    `;
}

document.getElementById("card").innerHTML = `
    <h2>${r.name}</h2>
    <p>Time: ${r.time}</p>
    <p>Difficulty: ${r.difficulty}</p>
    <div class= "modalGrid">
        <table border="1" class="ing-tbl">
            <tr>
                <th>Ingredient</th>
                <th>Quantity</th>
            </tr>

            ${rows}

        </table>
        <p class="cookingText">${r.cooking}</p>
    </div>
`;

}
function clsbtn (){
    document.querySelector(".modal-overlay").style.display="none"
    console.log("hello")
}
function HOME(){
    document.querySelector("#img1").scrollIntoView({
        behavior: "smooth"
    })
}
function git(){
    window.open("https://github.com/red0026", "_blank")
}