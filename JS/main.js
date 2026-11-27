
var mealName = document.getElementById("meal-name");
var mealDesc = document.getElementById("meal-description");
var prepTime = document.getElementById("prep-time");
var cookTime = document.getElementById("cook-time");
var servings = document.getElementById("servings");
var review = document.getElementById("review");
var reviewCount = document.getElementById("review-count");
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instructions-list");
var mealImg = document.getElementById("meal-img");
var chefTipsBox = document.getElementById("chef-tips");

var caloriesVal = document.getElementById("calories-value");
var proteinVal = document.getElementById("protein-value");
var carbsVal = document.getElementById("carbs-value");
var fatVal = document.getElementById("fat-value");
var fiberVal = document.getElementById("fiber-value");
var sodiumVal = document.getElementById("sodium-value");

var meals = [
    {
        title: "Thai Green Curry",
        description: "Vibrant and aromatic curry with vegetables and coconut milk",
        tags: ["Intermediate", "Asian"],
        rating: "4.7",
        reviews: "312 reviews",
        image: "./Images/photo-1455619452474-d2be8b1e70cd.avif",
        prepTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        ingredients: [
            "2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 red bell pepper, sliced",
            "100g green beans",
            "1 eggplant, cubed",
            "2 tablespoons fish sauce"
        ],
        instructions: [
            "Heat a large pot over medium heat. Add curry paste.",
            "Add half the coconut milk and stir.",
            "Add sliced chicken and cook until no longer pink.",
            "Add remaining coconut milk and vegetables.",
            "Simmer for 15-20 minutes.",
            "Serve hot with jasmine rice."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "22g",
            fat: "26g",
            fiber: "5g",
            sodium: "120mg"
        },
        chef: [
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce"
        ]
    },
    {
        title: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        tags: ["Easy", "American"],
        rating: "4.6",
        reviews: "421 reviews",
        image: "./Images/photo-1568901346375-23c9450c58cd.avif",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        chef: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
    {
        title: "Chicken Stir-Fry",
        description: "Quick and healthy stir-fry with colorful vegetables",
        tags: ["Easy", "Asian"],
        rating: "4.5",
        reviews: "324 reviews",
        image: "./Images/photo-1603133872878-684f208fb84b.avif",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated"
        ],
        instructions: [
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles."
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "34g",
            carbs: "18g",
            fat: "12g",
            fiber: "5g",
            sodium: "840mg"
        },
        chef: [
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch"
        ]
    },
    {
        title: "Lasagna Bolognese",
        description: "Layered Italian pasta with rich meat sauce and béchamel",
        tags: ["Intermediate", "Italian"],
        rating: "4.9",
        reviews: "478 reviews",
        image: "./Images/photo-1574894709920-11b28e7367e3.avif",
        prepTime: "30 min",
        cookTime: "90 min",
        servings: "4 people",
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
        ],
        instructions: [
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "28g",
            fiber: "6g",
            sodium: "920mg"
        },
        chef: [
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ]
    }
];

var currentIndex = 0;

function showRecipe(index) {
    var meal = meals[index];

    mealName.textContent = meal.title;
    mealDesc.textContent = meal.description;
    prepTime.textContent = meal.prepTime;
    cookTime.textContent = meal.cookTime;
    servings.textContent = meal.servings;

    if (review) {
        review.textContent = meal.rating;
    }
    if (reviewCount) {
        reviewCount.textContent = "(" + meal.reviews + ")";
    }

    if (mealImg) {
        mealImg.style.backgroundImage = "url(" + meal.image + ")";
        mealImg.style.backgroundSize = "cover";
        mealImg.style.backgroundPosition = "center";
    }

    if (ingredientsList) {
        var htmlIng = "";
        for (var i = 0; i < meal.ingredients.length; i++) {
            htmlIng += '<li class="d-flex align-items-center gap-3 mt-2">';
            htmlIng += '<div class="first-step align-items-center"><p class="m-0 fw-bold">' + (i + 1) + '</p></div>';
            htmlIng += '<span>' + meal.ingredients[i] + '</span>';
            htmlIng += '</li>';
        }
        ingredientsList.innerHTML = htmlIng;
    }

    if (instructionsList) {
        var htmlInstr = "";
        for (var j = 0; j < meal.instructions.length; j++) {
            htmlInstr += '<li class="d-flex align-items-start gap-3 mt-2">';
            htmlInstr += '<div class="cook-step1 align-items-center"><p class="m-0 fw-bold">' + (j + 1) + '</p></div>';
            htmlInstr += '<span>' + meal.instructions[j] + '</span>';
            htmlInstr += '</li>';
        }
        instructionsList.innerHTML = htmlInstr;
    }

    if (caloriesVal) { caloriesVal.textContent = meal.nutrition.calories; }
    if (proteinVal) { proteinVal.textContent = meal.nutrition.protein; }
    if (carbsVal) { carbsVal.textContent = meal.nutrition.carbs; }
    if (fatVal) { fatVal.textContent = meal.nutrition.fat; }
    if (fiberVal) { fiberVal.textContent = meal.nutrition.fiber; }
    if (sodiumVal) { sodiumVal.textContent = meal.nutrition.sodium; }

    if (chefTipsBox) {
        var htmlTips = "";
        for (var k = 0; k < meal.chef.length; k++) {
            htmlTips += '<div class="tip d-flex align-items-center gap-3 mt-3">';
            htmlTips += '<div class="tip-icon"><i class="fa-solid fa-check"></i></div>';
            htmlTips += '<div class="tip-content">' + meal.chef[k] + '</div>';
            htmlTips += '</div>';
        }
        chefTipsBox.innerHTML = htmlTips;
    }
}

function nextRecipe() {
    currentIndex = currentIndex + 1;
    if (currentIndex >= meals.length) {
        currentIndex = 0;
    }
    showRecipe(currentIndex);
}

showRecipe(currentIndex);
