import { Recipe } from "@shared/schema";

import pasta1 from "@assets/stock_images/delicious_pasta_carb_a0fcc80e.jpg";
import pasta2 from "@assets/stock_images/delicious_pasta_carb_bf767f36.jpg";
import pasta3 from "@assets/stock_images/delicious_pasta_carb_39750fd2.jpg";
import pasta4 from "@assets/stock_images/delicious_pasta_carb_22b7d310.jpg";
import pasta5 from "@assets/stock_images/delicious_pasta_carb_f647ee96.jpg";
import pasta6 from "@assets/stock_images/delicious_pasta_carb_154a0f2e.jpg";
import pasta7 from "@assets/stock_images/delicious_pasta_carb_bf68264c.jpg";
import pasta8 from "@assets/stock_images/delicious_pasta_carb_a49c680a.jpg";
import pasta9 from "@assets/stock_images/delicious_pasta_carb_07a3b059.jpg";
import pasta10 from "@assets/stock_images/delicious_pasta_carb_338d8208.jpg";

import chicken1 from "@assets/stock_images/grilled_chicken_stea_5d019277.jpg";
import chicken2 from "@assets/stock_images/grilled_chicken_stea_99e9e1cd.jpg";
import chicken3 from "@assets/stock_images/grilled_chicken_stea_83681dd9.jpg";
import chicken4 from "@assets/stock_images/grilled_chicken_stea_fa2a6dfa.jpg";
import chicken5 from "@assets/stock_images/grilled_chicken_stea_c3b477a7.jpg";
import chicken6 from "@assets/stock_images/grilled_chicken_stea_83e95d3d.jpg";
import chicken7 from "@assets/stock_images/grilled_chicken_stea_7a17c3b7.jpg";
import chicken8 from "@assets/stock_images/grilled_chicken_stea_4f1aec7d.jpg";
import chicken9 from "@assets/stock_images/grilled_chicken_stea_74cf0786.jpg";
import chicken10 from "@assets/stock_images/grilled_chicken_stea_9872caf0.jpg";

import salad1 from "@assets/stock_images/fresh_salad_bowl_hea_fb9a893d.jpg";
import salad2 from "@assets/stock_images/fresh_salad_bowl_hea_5dfd4a81.jpg";
import salad3 from "@assets/stock_images/fresh_salad_bowl_hea_07c6da34.jpg";
import salad4 from "@assets/stock_images/fresh_salad_bowl_hea_d09e336f.jpg";
import salad5 from "@assets/stock_images/fresh_salad_bowl_hea_9eacf5b0.jpg";
import salad6 from "@assets/stock_images/fresh_salad_bowl_hea_7df0ab6d.jpg";
import salad7 from "@assets/stock_images/fresh_salad_bowl_hea_ac417a83.jpg";
import salad8 from "@assets/stock_images/fresh_salad_bowl_hea_2612d9fc.jpg";
import salad9 from "@assets/stock_images/fresh_salad_bowl_hea_05e0fb54.jpg";
import salad10 from "@assets/stock_images/fresh_salad_bowl_hea_449d6d12.jpg";

import dessert1 from "@assets/stock_images/chocolate_cake_desse_d39223f0.jpg";
import dessert2 from "@assets/stock_images/chocolate_cake_desse_d9a4f1f9.jpg";
import dessert3 from "@assets/stock_images/chocolate_cake_desse_4c5f8b43.jpg";
import dessert4 from "@assets/stock_images/chocolate_cake_desse_b3e34cd0.jpg";
import dessert5 from "@assets/stock_images/chocolate_cake_desse_b4ce8e7f.jpg";
import dessert6 from "@assets/stock_images/chocolate_cake_desse_828394f2.jpg";
import dessert7 from "@assets/stock_images/chocolate_cake_desse_755f8f24.jpg";
import dessert8 from "@assets/stock_images/chocolate_cake_desse_d5857a8d.jpg";
import dessert9 from "@assets/stock_images/chocolate_cake_desse_66bc127d.jpg";
import dessert10 from "@assets/stock_images/chocolate_cake_desse_9cec22c5.jpg";

import asian1 from "@assets/stock_images/asian_stir_fry_noodl_dd9826e9.jpg";
import asian2 from "@assets/stock_images/asian_stir_fry_noodl_a5b8f481.jpg";
import asian3 from "@assets/stock_images/asian_stir_fry_noodl_a2623b27.jpg";
import asian4 from "@assets/stock_images/asian_stir_fry_noodl_5897ad0b.jpg";
import asian5 from "@assets/stock_images/asian_stir_fry_noodl_10e29003.jpg";
import asian6 from "@assets/stock_images/asian_stir_fry_noodl_efd9812a.jpg";
import asian7 from "@assets/stock_images/asian_stir_fry_noodl_8c1c7657.jpg";
import asian8 from "@assets/stock_images/asian_stir_fry_noodl_681db78b.jpg";
import asian9 from "@assets/stock_images/asian_stir_fry_noodl_10abcc97.jpg";
import asian10 from "@assets/stock_images/asian_stir_fry_noodl_11b541c8.jpg";

import breakfast1 from "@assets/stock_images/breakfast_pancakes_s_7720fccf.jpg";
import breakfast2 from "@assets/stock_images/breakfast_pancakes_s_78af052b.jpg";
import breakfast3 from "@assets/stock_images/breakfast_pancakes_s_a855b877.jpg";
import breakfast4 from "@assets/stock_images/breakfast_pancakes_s_d46d14f7.jpg";
import breakfast5 from "@assets/stock_images/breakfast_pancakes_s_285c9ec0.jpg";
import breakfast6 from "@assets/stock_images/breakfast_pancakes_s_3d094719.jpg";
import breakfast7 from "@assets/stock_images/breakfast_pancakes_s_426331a9.jpg";
import breakfast8 from "@assets/stock_images/breakfast_pancakes_s_89453740.jpg";
import breakfast9 from "@assets/stock_images/breakfast_pancakes_s_add9c977.jpg";
import breakfast10 from "@assets/stock_images/breakfast_pancakes_s_a387995e.jpg";

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Classic Carbonara",
    image: pasta1,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale",
      "4 large eggs",
      "100g Pecorino Romano cheese",
      "Black pepper to taste",
      "Salt for pasta water"
    ],
    steps: [
      "Bring a large pot of salted water to boil and cook spaghetti according to package directions.",
      "While pasta cooks, cut pancetta into small cubes and fry in a large pan until crispy.",
      "In a bowl, whisk together eggs, grated Pecorino, and plenty of black pepper.",
      "Reserve 1 cup of pasta water, then drain the spaghetti.",
      "Add hot pasta to the pan with pancetta, remove from heat.",
      "Quickly stir in the egg mixture, adding pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra Pecorino and black pepper."
    ]
  },
  {
    id: "2",
    title: "Creamy Pesto Pasta",
    image: pasta2,
    prepTime: 10,
    cookTime: 12,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g pasta of choice",
      "2 cups fresh basil leaves",
      "1/2 cup pine nuts",
      "2 cloves garlic",
      "1/2 cup Parmesan cheese",
      "1/2 cup olive oil",
      "1/2 cup heavy cream",
      "Salt and pepper to taste"
    ],
    steps: [
      "Cook pasta in salted boiling water until al dente.",
      "In a food processor, blend basil, pine nuts, garlic, and Parmesan.",
      "Slowly add olive oil while blending until smooth.",
      "In a large pan, heat the pesto with heavy cream over low heat.",
      "Drain pasta and toss with the creamy pesto sauce.",
      "Serve with extra Parmesan and fresh basil leaves."
    ]
  },
  {
    id: "3",
    title: "Spicy Arrabbiata",
    image: pasta3,
    prepTime: 5,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g penne pasta",
      "400g canned tomatoes",
      "4 cloves garlic",
      "2 red chili peppers",
      "1/4 cup olive oil",
      "Fresh parsley",
      "Salt to taste"
    ],
    steps: [
      "Cook penne in salted boiling water until al dente.",
      "Heat olive oil in a pan and sauté minced garlic and chopped chili.",
      "Add crushed tomatoes and simmer for 15 minutes.",
      "Season with salt and stir in fresh parsley.",
      "Toss drained pasta with the spicy sauce.",
      "Serve hot with a drizzle of olive oil."
    ]
  },
  {
    id: "4",
    title: "Mushroom Alfredo",
    image: pasta4,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "400g fettuccine",
      "300g mixed mushrooms",
      "2 cups heavy cream",
      "1 cup Parmesan cheese",
      "3 cloves garlic",
      "2 tbsp butter",
      "Fresh thyme",
      "Salt and pepper"
    ],
    steps: [
      "Cook fettuccine according to package directions.",
      "Sauté sliced mushrooms in butter until golden.",
      "Add minced garlic and cook for 1 minute.",
      "Pour in heavy cream and simmer until slightly thickened.",
      "Stir in Parmesan cheese and fresh thyme.",
      "Toss pasta with the creamy mushroom sauce.",
      "Serve with extra Parmesan and black pepper."
    ]
  },
  {
    id: "5",
    title: "Lemon Garlic Shrimp Pasta",
    image: pasta5,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "400g linguine",
      "500g large shrimp",
      "4 cloves garlic",
      "2 lemons (juice and zest)",
      "1/4 cup white wine",
      "3 tbsp butter",
      "Fresh parsley",
      "Red pepper flakes"
    ],
    steps: [
      "Cook linguine in salted water until al dente.",
      "Season shrimp with salt, pepper, and red pepper flakes.",
      "Sauté garlic in butter, then add shrimp and cook until pink.",
      "Add white wine and lemon juice, simmer for 2 minutes.",
      "Toss drained pasta with shrimp and sauce.",
      "Garnish with lemon zest and fresh parsley.",
      "Serve immediately."
    ]
  },
  {
    id: "6",
    title: "Bolognese Sauce",
    image: pasta6,
    prepTime: 15,
    cookTime: 90,
    servings: 6,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "500g ground beef",
      "200g pancetta",
      "1 onion, diced",
      "2 carrots, diced",
      "2 celery stalks, diced",
      "400g canned tomatoes",
      "1 cup red wine",
      "1 cup milk",
      "2 tbsp tomato paste",
      "Salt and pepper"
    ],
    steps: [
      "Sauté pancetta in a large pot until crispy.",
      "Add ground beef and brown thoroughly.",
      "Add onion, carrots, and celery, cook until softened.",
      "Pour in red wine and let it reduce by half.",
      "Add tomatoes, tomato paste, and milk.",
      "Simmer on low heat for 90 minutes, stirring occasionally.",
      "Season with salt and pepper, serve over fresh pasta."
    ]
  },
  {
    id: "7",
    title: "Cacio e Pepe",
    image: pasta7,
    prepTime: 5,
    cookTime: 12,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti",
      "200g Pecorino Romano cheese",
      "2 tsp black peppercorns",
      "Salt for pasta water"
    ],
    steps: [
      "Toast peppercorns in a dry pan, then coarsely grind.",
      "Cook spaghetti in salted boiling water.",
      "Reserve 2 cups of pasta water before draining.",
      "In a large bowl, mix grated Pecorino with pasta water to form a paste.",
      "Add hot pasta and toss vigorously, adding more water as needed.",
      "The sauce should be creamy and coat the pasta.",
      "Serve immediately with extra pepper and cheese."
    ]
  },
  {
    id: "8",
    title: "Seafood Linguine",
    image: pasta8,
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    difficulty: "Hard",
    cuisine: "Italian",
    ingredients: [
      "400g linguine",
      "300g mussels",
      "200g clams",
      "200g shrimp",
      "4 cloves garlic",
      "1 cup white wine",
      "400g canned tomatoes",
      "Fresh parsley",
      "Olive oil",
      "Red pepper flakes"
    ],
    steps: [
      "Clean mussels and clams thoroughly.",
      "Cook linguine until al dente.",
      "Sauté garlic in olive oil, add red pepper flakes.",
      "Add mussels and clams with white wine, cover until they open.",
      "Add shrimp and cook until pink.",
      "Stir in tomatoes and simmer for 5 minutes.",
      "Toss pasta with seafood sauce and fresh parsley.",
      "Serve immediately."
    ]
  },
  {
    id: "9",
    title: "Aglio e Olio",
    image: pasta9,
    prepTime: 5,
    cookTime: 12,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti",
      "6 cloves garlic",
      "1/2 cup olive oil",
      "1 tsp red pepper flakes",
      "Fresh parsley",
      "Parmesan cheese (optional)",
      "Salt to taste"
    ],
    steps: [
      "Cook spaghetti in salted water until al dente.",
      "Thinly slice garlic cloves.",
      "Heat olive oil in a large pan over medium heat.",
      "Add garlic and red pepper flakes, cook until golden.",
      "Add drained pasta and toss well.",
      "Stir in fresh parsley.",
      "Serve with Parmesan if desired."
    ]
  },
  {
    id: "10",
    title: "Truffle Mushroom Pasta",
    image: pasta10,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "400g tagliatelle",
      "400g mixed mushrooms",
      "3 cloves garlic",
      "1 cup heavy cream",
      "2 tbsp truffle oil",
      "1/2 cup Parmesan",
      "Fresh thyme",
      "Salt and pepper"
    ],
    steps: [
      "Cook tagliatelle until al dente.",
      "Sauté mushrooms in olive oil until golden.",
      "Add garlic and thyme, cook for 1 minute.",
      "Pour in cream and simmer until thickened.",
      "Toss pasta with mushroom cream sauce.",
      "Drizzle with truffle oil and mix well.",
      "Serve with Parmesan and black pepper."
    ]
  },
  {
    id: "11",
    title: "Herb Grilled Chicken",
    image: chicken1,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken breasts",
      "3 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 tbsp fresh rosemary",
      "1 tbsp fresh thyme",
      "1 lemon (juice and zest)",
      "Salt and pepper"
    ],
    steps: [
      "Mix olive oil, garlic, herbs, lemon juice, and zest in a bowl.",
      "Season chicken with salt and pepper, then coat with marinade.",
      "Let marinate for at least 30 minutes.",
      "Preheat grill to medium-high heat.",
      "Grill chicken for 6-7 minutes per side until cooked through.",
      "Let rest for 5 minutes before serving.",
      "Serve with grilled vegetables."
    ]
  },
  {
    id: "12",
    title: "Honey Mustard Chicken",
    image: chicken2,
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken thighs",
      "3 tbsp honey",
      "2 tbsp Dijon mustard",
      "1 tbsp whole grain mustard",
      "2 cloves garlic",
      "1 tbsp olive oil",
      "Salt and pepper"
    ],
    steps: [
      "Preheat oven to 200°C (400°F).",
      "Mix honey, both mustards, minced garlic, and olive oil.",
      "Season chicken with salt and pepper.",
      "Coat chicken with honey mustard mixture.",
      "Place in baking dish and bake for 30 minutes.",
      "Baste halfway through cooking.",
      "Serve with roasted vegetables."
    ]
  },
  {
    id: "13",
    title: "Lemon Pepper Chicken",
    image: chicken3,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken breasts",
      "2 lemons (juice and zest)",
      "2 tsp black pepper",
      "3 cloves garlic",
      "2 tbsp butter",
      "Fresh parsley",
      "Salt to taste"
    ],
    steps: [
      "Season chicken with salt and pepper.",
      "Heat butter in a large skillet over medium-high heat.",
      "Cook chicken for 6-7 minutes per side.",
      "Add garlic, lemon juice, and zest to the pan.",
      "Cook for 2 more minutes, basting chicken.",
      "Garnish with fresh parsley.",
      "Serve hot."
    ]
  },
  {
    id: "14",
    title: "BBQ Glazed Chicken",
    image: chicken4,
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken legs",
      "1 cup BBQ sauce",
      "2 tbsp honey",
      "1 tbsp apple cider vinegar",
      "1 tsp smoked paprika",
      "1 tsp garlic powder",
      "Salt and pepper"
    ],
    steps: [
      "Preheat oven to 200°C (400°F).",
      "Mix BBQ sauce, honey, vinegar, paprika, and garlic powder.",
      "Season chicken with salt and pepper.",
      "Brush chicken with BBQ mixture.",
      "Bake for 35 minutes, brushing with sauce every 10 minutes.",
      "Broil for 2-3 minutes for caramelization.",
      "Serve with coleslaw."
    ]
  },
  {
    id: "15",
    title: "Teriyaki Chicken",
    image: chicken5,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "4 chicken thighs",
      "1/4 cup soy sauce",
      "2 tbsp mirin",
      "2 tbsp honey",
      "1 tbsp rice vinegar",
      "2 cloves garlic",
      "1 tsp fresh ginger",
      "Sesame seeds"
    ],
    steps: [
      "Mix soy sauce, mirin, honey, vinegar, garlic, and ginger.",
      "Marinate chicken for 30 minutes.",
      "Heat a pan over medium-high heat.",
      "Cook chicken skin-side down for 7 minutes.",
      "Flip and cook for another 7 minutes.",
      "Pour marinade over chicken and simmer until glazed.",
      "Garnish with sesame seeds and serve."
    ]
  },
  {
    id: "16",
    title: "Garlic Butter Chicken",
    image: chicken6,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken breasts",
      "4 tbsp butter",
      "6 cloves garlic",
      "1 cup chicken broth",
      "1/2 cup heavy cream",
      "Fresh thyme",
      "Salt and pepper"
    ],
    steps: [
      "Season chicken with salt and pepper.",
      "Melt 2 tbsp butter in a pan and cook chicken until golden.",
      "Remove chicken and set aside.",
      "Add remaining butter and sauté garlic.",
      "Add broth and cream, simmer until thickened.",
      "Return chicken to pan and cook through.",
      "Garnish with fresh thyme and serve."
    ]
  },
  {
    id: "17",
    title: "Cajun Spiced Chicken",
    image: chicken7,
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 chicken breasts",
      "2 tbsp Cajun seasoning",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "1/2 tsp cayenne pepper",
      "Salt to taste"
    ],
    steps: [
      "Mix Cajun seasoning, paprika, cayenne, and salt.",
      "Rub chicken with olive oil, then coat with spice mixture.",
      "Let sit for 15 minutes.",
      "Heat a grill pan over high heat.",
      "Cook chicken for 6-7 minutes per side.",
      "Let rest for 5 minutes.",
      "Serve with rice and vegetables."
    ]
  },
  {
    id: "18",
    title: "Mediterranean Chicken",
    image: chicken8,
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Mediterranean",
    ingredients: [
      "4 chicken thighs",
      "1 cup cherry tomatoes",
      "1/2 cup Kalamata olives",
      "1/2 cup feta cheese",
      "3 cloves garlic",
      "2 tbsp olive oil",
      "Fresh oregano",
      "Lemon wedges"
    ],
    steps: [
      "Preheat oven to 190°C (375°F).",
      "Season chicken with salt, pepper, and oregano.",
      "Heat olive oil in an oven-safe pan.",
      "Brown chicken on both sides.",
      "Add tomatoes, olives, and garlic.",
      "Transfer to oven and bake for 20 minutes.",
      "Top with feta and serve with lemon wedges."
    ]
  },
  {
    id: "19",
    title: "Orange Glazed Chicken",
    image: chicken9,
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "4 chicken breasts",
      "1 cup orange juice",
      "3 tbsp honey",
      "2 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tsp cornstarch",
      "Orange zest",
      "Green onions"
    ],
    steps: [
      "Season chicken with salt and pepper.",
      "Cook chicken in a pan until golden and cooked through.",
      "Remove chicken and set aside.",
      "Mix orange juice, honey, soy sauce, and vinegar in the pan.",
      "Simmer until reduced by half.",
      "Mix cornstarch with water and add to thicken.",
      "Pour glaze over chicken, garnish with zest and green onions."
    ]
  },
  {
    id: "20",
    title: "Pesto Chicken",
    image: chicken10,
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "4 chicken breasts",
      "1/2 cup pesto sauce",
      "1 cup cherry tomatoes",
      "1/2 cup mozzarella",
      "2 tbsp olive oil",
      "Fresh basil",
      "Salt and pepper"
    ],
    steps: [
      "Preheat oven to 200°C (400°F).",
      "Season chicken with salt and pepper.",
      "Sear chicken in olive oil until golden.",
      "Spread pesto on each chicken breast.",
      "Top with tomatoes and mozzarella.",
      "Bake for 15 minutes until cheese melts.",
      "Garnish with fresh basil and serve."
    ]
  },
  {
    id: "21",
    title: "Greek Salad",
    image: salad1,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
      "4 cups romaine lettuce",
      "2 tomatoes, diced",
      "1 cucumber, sliced",
      "1/2 red onion, sliced",
      "1 cup feta cheese",
      "1/2 cup Kalamata olives",
      "1/4 cup olive oil",
      "2 tbsp red wine vinegar",
      "1 tsp oregano"
    ],
    steps: [
      "Chop lettuce and place in a large bowl.",
      "Add tomatoes, cucumber, and red onion.",
      "Top with feta cheese and olives.",
      "Whisk together olive oil, vinegar, and oregano.",
      "Drizzle dressing over salad.",
      "Toss gently and serve immediately."
    ]
  },
  {
    id: "22",
    title: "Caesar Salad",
    image: salad2,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "1 head romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup Parmesan cheese",
      "2 cups croutons",
      "1 lemon",
      "Black pepper"
    ],
    steps: [
      "Chop romaine lettuce into bite-sized pieces.",
      "Place lettuce in a large bowl.",
      "Add Caesar dressing and toss well.",
      "Top with croutons and grated Parmesan.",
      "Squeeze fresh lemon juice over salad.",
      "Add black pepper to taste and serve."
    ]
  },
  {
    id: "23",
    title: "Quinoa Power Bowl",
    image: salad3,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Healthy",
    ingredients: [
      "2 cups cooked quinoa",
      "2 cups kale, chopped",
      "1 cup chickpeas",
      "1 avocado, sliced",
      "1/2 cup cherry tomatoes",
      "1/4 cup tahini",
      "2 tbsp lemon juice",
      "Salt and pepper"
    ],
    steps: [
      "Cook quinoa according to package directions.",
      "Massage kale with a bit of olive oil.",
      "Divide quinoa among bowls.",
      "Top with kale, chickpeas, avocado, and tomatoes.",
      "Mix tahini with lemon juice and water to thin.",
      "Drizzle dressing over bowls.",
      "Season with salt and pepper."
    ]
  },
  {
    id: "24",
    title: "Asian Noodle Salad",
    image: salad4,
    prepTime: 20,
    cookTime: 10,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "200g rice noodles",
      "2 cups shredded cabbage",
      "1 carrot, julienned",
      "1 cucumber, julienned",
      "2 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tbsp sesame oil",
      "2 tbsp peanut butter",
      "Cilantro and peanuts"
    ],
    steps: [
      "Cook rice noodles according to package directions.",
      "Rinse with cold water and drain.",
      "Mix soy sauce, vinegar, sesame oil, and peanut butter.",
      "Toss noodles with cabbage, carrot, and cucumber.",
      "Pour dressing over salad and mix well.",
      "Garnish with cilantro and crushed peanuts.",
      "Serve chilled."
    ]
  },
  {
    id: "25",
    title: "Caprese Salad",
    image: salad5,
    prepTime: 10,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "4 large tomatoes",
      "400g fresh mozzarella",
      "Fresh basil leaves",
      "3 tbsp olive oil",
      "2 tbsp balsamic glaze",
      "Salt and pepper"
    ],
    steps: [
      "Slice tomatoes and mozzarella into 1/4 inch rounds.",
      "Arrange alternating slices on a platter.",
      "Tuck basil leaves between slices.",
      "Drizzle with olive oil and balsamic glaze.",
      "Season with salt and pepper.",
      "Serve immediately."
    ]
  },
  {
    id: "26",
    title: "Cobb Salad",
    image: salad6,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "American",
    ingredients: [
      "4 cups romaine lettuce",
      "2 chicken breasts, cooked",
      "4 hard-boiled eggs",
      "6 strips bacon",
      "2 avocados",
      "2 tomatoes",
      "1/2 cup blue cheese",
      "Ranch dressing"
    ],
    steps: [
      "Chop lettuce and place in a large bowl.",
      "Cook and chop bacon until crispy.",
      "Dice cooked chicken, eggs, avocados, and tomatoes.",
      "Arrange toppings in rows on lettuce.",
      "Crumble blue cheese over salad.",
      "Serve with ranch dressing on the side."
    ]
  },
  {
    id: "27",
    title: "Kale and Apple Salad",
    image: salad7,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Healthy",
    ingredients: [
      "4 cups kale, chopped",
      "2 apples, thinly sliced",
      "1/2 cup walnuts",
      "1/2 cup dried cranberries",
      "1/4 cup goat cheese",
      "3 tbsp apple cider vinegar",
      "2 tbsp olive oil",
      "1 tbsp honey"
    ],
    steps: [
      "Massage kale with a bit of olive oil to soften.",
      "Add sliced apples, walnuts, and cranberries.",
      "Whisk together vinegar, olive oil, and honey.",
      "Pour dressing over salad and toss.",
      "Crumble goat cheese on top.",
      "Serve immediately."
    ]
  },
  {
    id: "28",
    title: "Mediterranean Chickpea Salad",
    image: salad8,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
      "2 cans chickpeas",
      "1 cucumber, diced",
      "2 tomatoes, diced",
      "1/2 red onion, diced",
      "1/2 cup feta cheese",
      "3 tbsp olive oil",
      "2 tbsp lemon juice",
      "Fresh parsley"
    ],
    steps: [
      "Drain and rinse chickpeas.",
      "Combine chickpeas, cucumber, tomatoes, and onion in a bowl.",
      "Whisk together olive oil and lemon juice.",
      "Pour dressing over salad and toss.",
      "Top with feta and fresh parsley.",
      "Chill for 30 minutes before serving."
    ]
  },
  {
    id: "29",
    title: "Thai Mango Salad",
    image: salad9,
    prepTime: 20,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "2 mangoes, julienned",
      "2 cups shredded cabbage",
      "1 carrot, julienned",
      "1/4 cup peanuts",
      "2 tbsp lime juice",
      "1 tbsp fish sauce",
      "1 tbsp honey",
      "Fresh mint and cilantro"
    ],
    steps: [
      "Combine mango, cabbage, and carrot in a bowl.",
      "Whisk together lime juice, fish sauce, and honey.",
      "Pour dressing over salad and toss.",
      "Top with crushed peanuts.",
      "Garnish with mint and cilantro.",
      "Serve immediately."
    ]
  },
  {
    id: "30",
    title: "Strawberry Spinach Salad",
    image: salad10,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "4 cups baby spinach",
      "2 cups strawberries, sliced",
      "1/2 cup candied pecans",
      "1/2 cup goat cheese",
      "1/4 cup balsamic vinegar",
      "2 tbsp olive oil",
      "1 tbsp honey"
    ],
    steps: [
      "Place spinach in a large bowl.",
      "Add sliced strawberries and candied pecans.",
      "Whisk together balsamic vinegar, olive oil, and honey.",
      "Drizzle dressing over salad.",
      "Crumble goat cheese on top.",
      "Toss gently and serve."
    ]
  },
  {
    id: "31",
    title: "Classic Chocolate Cake",
    image: dessert1,
    prepTime: 20,
    cookTime: 35,
    servings: 12,
    difficulty: "Medium",
    cuisine: "American",
    ingredients: [
      "2 cups all-purpose flour",
      "2 cups sugar",
      "3/4 cup cocoa powder",
      "2 tsp baking soda",
      "1 cup buttermilk",
      "1 cup hot coffee",
      "1/2 cup vegetable oil",
      "2 eggs",
      "1 tsp vanilla"
    ],
    steps: [
      "Preheat oven to 175°C (350°F).",
      "Mix flour, sugar, cocoa, and baking soda.",
      "Add buttermilk, coffee, oil, eggs, and vanilla.",
      "Beat until smooth.",
      "Pour into greased cake pans.",
      "Bake for 30-35 minutes.",
      "Cool completely before frosting."
    ]
  },
  {
    id: "32",
    title: "Tiramisu",
    image: dessert2,
    prepTime: 30,
    cookTime: 0,
    servings: 8,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "6 egg yolks",
      "3/4 cup sugar",
      "500g mascarpone",
      "2 cups strong coffee",
      "3 tbsp coffee liqueur",
      "24 ladyfinger cookies",
      "Cocoa powder for dusting"
    ],
    steps: [
      "Whisk egg yolks and sugar until thick.",
      "Add mascarpone and mix until smooth.",
      "Combine coffee and liqueur in a shallow dish.",
      "Dip ladyfingers briefly in coffee mixture.",
      "Layer soaked ladyfingers in a dish.",
      "Spread half the mascarpone mixture over cookies.",
      "Repeat layers, dust with cocoa, and chill for 4 hours."
    ]
  },
  {
    id: "33",
    title: "Lemon Tart",
    image: dessert3,
    prepTime: 25,
    cookTime: 40,
    servings: 8,
    difficulty: "Medium",
    cuisine: "French",
    ingredients: [
      "1 pre-made tart shell",
      "4 eggs",
      "1 cup sugar",
      "3/4 cup lemon juice",
      "1 tbsp lemon zest",
      "1/2 cup heavy cream",
      "Powdered sugar for dusting"
    ],
    steps: [
      "Preheat oven to 175°C (350°F).",
      "Whisk eggs and sugar until combined.",
      "Add lemon juice, zest, and cream.",
      "Pour into tart shell.",
      "Bake for 35-40 minutes until set.",
      "Cool completely and refrigerate.",
      "Dust with powdered sugar before serving."
    ]
  },
  {
    id: "34",
    title: "Molten Lava Cake",
    image: dessert4,
    prepTime: 15,
    cookTime: 12,
    servings: 4,
    difficulty: "Medium",
    cuisine: "French",
    ingredients: [
      "200g dark chocolate",
      "1/2 cup butter",
      "2 eggs",
      "2 egg yolks",
      "1/4 cup sugar",
      "2 tbsp flour",
      "Butter for ramekins"
    ],
    steps: [
      "Preheat oven to 220°C (425°F).",
      "Melt chocolate and butter together.",
      "Whisk eggs, yolks, and sugar until thick.",
      "Fold in chocolate mixture and flour.",
      "Pour into buttered ramekins.",
      "Bake for 12 minutes.",
      "Invert onto plates and serve immediately."
    ]
  },
  {
    id: "35",
    title: "Cheesecake",
    image: dessert5,
    prepTime: 30,
    cookTime: 60,
    servings: 12,
    difficulty: "Hard",
    cuisine: "American",
    ingredients: [
      "2 cups graham cracker crumbs",
      "1/2 cup melted butter",
      "900g cream cheese",
      "1 cup sugar",
      "3 eggs",
      "1 tsp vanilla",
      "1 cup sour cream"
    ],
    steps: [
      "Preheat oven to 160°C (325°F).",
      "Mix graham cracker crumbs with butter, press into pan.",
      "Beat cream cheese and sugar until smooth.",
      "Add eggs one at a time, then vanilla.",
      "Pour over crust.",
      "Bake for 60 minutes.",
      "Cool, then refrigerate for 4 hours before serving."
    ]
  },
  {
    id: "36",
    title: "Brownies",
    image: dessert6,
    prepTime: 15,
    cookTime: 30,
    servings: 16,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "1/2 cup butter",
      "200g dark chocolate",
      "1 cup sugar",
      "2 eggs",
      "1 tsp vanilla",
      "1/2 cup flour",
      "1/4 cup cocoa powder",
      "1/4 tsp salt"
    ],
    steps: [
      "Preheat oven to 175°C (350°F).",
      "Melt butter and chocolate together.",
      "Stir in sugar, eggs, and vanilla.",
      "Add flour, cocoa, and salt.",
      "Pour into greased pan.",
      "Bake for 25-30 minutes.",
      "Cool before cutting into squares."
    ]
  },
  {
    id: "37",
    title: "Crème Brûlée",
    image: dessert7,
    prepTime: 20,
    cookTime: 45,
    servings: 6,
    difficulty: "Hard",
    cuisine: "French",
    ingredients: [
      "2 cups heavy cream",
      "5 egg yolks",
      "1/2 cup sugar",
      "1 tsp vanilla",
      "Extra sugar for caramelizing"
    ],
    steps: [
      "Preheat oven to 150°C (300°F).",
      "Heat cream until just simmering.",
      "Whisk egg yolks, sugar, and vanilla.",
      "Slowly add hot cream to egg mixture.",
      "Pour into ramekins and place in water bath.",
      "Bake for 40-45 minutes until set.",
      "Chill, then top with sugar and torch until caramelized."
    ]
  },
  {
    id: "38",
    title: "Chocolate Mousse",
    image: dessert8,
    prepTime: 20,
    cookTime: 0,
    servings: 6,
    difficulty: "Medium",
    cuisine: "French",
    ingredients: [
      "200g dark chocolate",
      "3 eggs, separated",
      "2 tbsp sugar",
      "1 cup heavy cream",
      "1 tsp vanilla"
    ],
    steps: [
      "Melt chocolate and let cool slightly.",
      "Whisk egg yolks and add to chocolate.",
      "Whip egg whites with sugar until stiff peaks form.",
      "Whip cream until soft peaks form.",
      "Fold egg whites into chocolate mixture.",
      "Fold in whipped cream.",
      "Chill for at least 2 hours before serving."
    ]
  },
  {
    id: "39",
    title: "Apple Pie",
    image: dessert9,
    prepTime: 30,
    cookTime: 50,
    servings: 8,
    difficulty: "Medium",
    cuisine: "American",
    ingredients: [
      "2 pie crusts",
      "6 apples, sliced",
      "3/4 cup sugar",
      "2 tbsp flour",
      "1 tsp cinnamon",
      "1/4 tsp nutmeg",
      "2 tbsp butter",
      "1 egg for wash"
    ],
    steps: [
      "Preheat oven to 190°C (375°F).",
      "Mix apples, sugar, flour, and spices.",
      "Place bottom crust in pie pan.",
      "Add apple filling and dot with butter.",
      "Cover with top crust and crimp edges.",
      "Brush with egg wash and cut vents.",
      "Bake for 45-50 minutes until golden."
    ]
  },
  {
    id: "40",
    title: "Panna Cotta",
    image: dessert10,
    prepTime: 15,
    cookTime: 5,
    servings: 6,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "2 cups heavy cream",
      "1/2 cup sugar",
      "1 tsp vanilla",
      "2 tsp gelatin",
      "3 tbsp water",
      "Fresh berries for serving"
    ],
    steps: [
      "Bloom gelatin in water for 5 minutes.",
      "Heat cream and sugar until just simmering.",
      "Remove from heat and stir in gelatin and vanilla.",
      "Pour into molds or cups.",
      "Refrigerate for at least 4 hours.",
      "Unmold or serve in cups with fresh berries."
    ]
  },
  {
    id: "41",
    title: "Pad Thai",
    image: asian1,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    ingredients: [
      "200g rice noodles",
      "200g shrimp",
      "2 eggs",
      "3 tbsp fish sauce",
      "2 tbsp tamarind paste",
      "2 tbsp sugar",
      "1/4 cup peanuts",
      "Bean sprouts",
      "Lime wedges",
      "Green onions"
    ],
    steps: [
      "Soak rice noodles in warm water for 30 minutes.",
      "Mix fish sauce, tamarind, and sugar.",
      "Heat oil in a wok, scramble eggs and set aside.",
      "Stir-fry shrimp until pink.",
      "Add drained noodles and sauce, toss well.",
      "Add eggs back in with bean sprouts and peanuts.",
      "Serve with lime wedges and green onions."
    ]
  },
  {
    id: "42",
    title: "Chicken Lo Mein",
    image: asian2,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "300g lo mein noodles",
      "2 chicken breasts",
      "2 cups mixed vegetables",
      "3 tbsp soy sauce",
      "2 tbsp oyster sauce",
      "1 tbsp sesame oil",
      "3 cloves garlic",
      "1 tsp ginger"
    ],
    steps: [
      "Cook noodles according to package directions.",
      "Slice chicken and stir-fry until cooked.",
      "Add garlic and ginger, cook for 1 minute.",
      "Add vegetables and stir-fry until tender.",
      "Mix soy sauce, oyster sauce, and sesame oil.",
      "Add noodles and sauce to the wok, toss well.",
      "Serve hot."
    ]
  },
  {
    id: "43",
    title: "Beef and Broccoli",
    image: asian3,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "500g beef sirloin",
      "3 cups broccoli florets",
      "3 tbsp soy sauce",
      "2 tbsp oyster sauce",
      "1 tbsp cornstarch",
      "3 cloves garlic",
      "1 tsp ginger",
      "2 tbsp vegetable oil"
    ],
    steps: [
      "Slice beef thinly and marinate in soy sauce and cornstarch.",
      "Blanch broccoli in boiling water for 2 minutes.",
      "Heat oil in a wok and stir-fry beef until browned.",
      "Remove beef and set aside.",
      "Stir-fry garlic and ginger.",
      "Add broccoli, beef, and oyster sauce.",
      "Toss well and serve over rice."
    ]
  },
  {
    id: "44",
    title: "Singapore Noodles",
    image: asian4,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    ingredients: [
      "200g rice vermicelli",
      "200g shrimp",
      "2 eggs",
      "1 cup bean sprouts",
      "2 tbsp curry powder",
      "3 tbsp soy sauce",
      "2 cloves garlic",
      "Green onions"
    ],
    steps: [
      "Soak vermicelli in hot water until soft.",
      "Scramble eggs and set aside.",
      "Stir-fry shrimp with garlic and curry powder.",
      "Add drained noodles and soy sauce.",
      "Toss in eggs and bean sprouts.",
      "Cook for 2-3 minutes.",
      "Garnish with green onions and serve."
    ]
  },
  {
    id: "45",
    title: "Yakisoba",
    image: asian5,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "300g yakisoba noodles",
      "200g pork belly",
      "2 cups cabbage",
      "1 carrot",
      "3 tbsp yakisoba sauce",
      "2 tbsp vegetable oil",
      "Pickled ginger",
      "Nori strips"
    ],
    steps: [
      "Cook noodles according to package directions.",
      "Slice pork and vegetables.",
      "Stir-fry pork until crispy.",
      "Add vegetables and cook until tender.",
      "Add noodles and yakisoba sauce.",
      "Toss everything together.",
      "Serve with pickled ginger and nori."
    ]
  },
  {
    id: "46",
    title: "Korean Japchae",
    image: asian6,
    prepTime: 25,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    ingredients: [
      "200g sweet potato noodles",
      "200g beef",
      "2 cups spinach",
      "1 carrot, julienned",
      "5 shiitake mushrooms",
      "3 tbsp soy sauce",
      "2 tbsp sesame oil",
      "2 tbsp sugar",
      "Sesame seeds"
    ],
    steps: [
      "Cook noodles according to package directions.",
      "Stir-fry beef with soy sauce and sugar.",
      "Separately stir-fry each vegetable.",
      "Mix noodles with all ingredients.",
      "Add sesame oil and toss well.",
      "Garnish with sesame seeds.",
      "Serve warm or at room temperature."
    ]
  },
  {
    id: "47",
    title: "Vietnamese Pho",
    image: asian7,
    prepTime: 30,
    cookTime: 120,
    servings: 4,
    difficulty: "Hard",
    cuisine: "Asian",
    ingredients: [
      "500g beef bones",
      "200g rice noodles",
      "200g beef sirloin",
      "1 onion, charred",
      "5cm ginger, charred",
      "2 star anise",
      "1 cinnamon stick",
      "Fish sauce",
      "Bean sprouts",
      "Fresh herbs"
    ],
    steps: [
      "Simmer beef bones for 2 hours with onion, ginger, and spices.",
      "Strain broth and season with fish sauce.",
      "Cook rice noodles according to package.",
      "Slice beef thinly.",
      "Place noodles in bowls and top with raw beef.",
      "Pour hot broth over to cook the beef.",
      "Serve with bean sprouts and fresh herbs."
    ]
  },
  {
    id: "48",
    title: "Udon Stir Fry",
    image: asian8,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    ingredients: [
      "400g udon noodles",
      "200g chicken",
      "2 cups vegetables",
      "3 tbsp soy sauce",
      "2 tbsp mirin",
      "1 tbsp sesame oil",
      "2 cloves garlic",
      "Green onions"
    ],
    steps: [
      "Cook udon noodles and drain.",
      "Stir-fry chicken until cooked.",
      "Add garlic and vegetables.",
      "Add noodles, soy sauce, and mirin.",
      "Drizzle with sesame oil.",
      "Toss well and cook for 2 minutes.",
      "Garnish with green onions."
    ]
  },
  {
    id: "49",
    title: "Dan Dan Noodles",
    image: asian9,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    ingredients: [
      "300g noodles",
      "200g ground pork",
      "3 tbsp soy sauce",
      "2 tbsp Sichuan peppercorns",
      "2 tbsp chili oil",
      "2 tbsp sesame paste",
      "3 cloves garlic",
      "Green onions",
      "Peanuts"
    ],
    steps: [
      "Cook noodles according to package.",
      "Stir-fry ground pork until crispy.",
      "Mix soy sauce, sesame paste, and chili oil.",
      "Toast Sichuan peppercorns and crush.",
      "Toss noodles with sauce.",
      "Top with pork, peppercorns, and garlic.",
      "Garnish with green onions and peanuts."
    ]
  },
  {
    id: "50",
    title: "Ramen Bowl",
    image: asian10,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    ingredients: [
      "4 packs ramen noodles",
      "4 cups chicken broth",
      "2 chicken breasts",
      "4 soft-boiled eggs",
      "2 cups bok choy",
      "3 tbsp soy sauce",
      "2 tbsp miso paste",
      "Green onions",
      "Nori sheets"
    ],
    steps: [
      "Simmer chicken in broth for 20 minutes.",
      "Remove chicken and shred.",
      "Add miso paste and soy sauce to broth.",
      "Cook ramen noodles and divide among bowls.",
      "Blanch bok choy.",
      "Pour hot broth over noodles.",
      "Top with chicken, eggs, bok choy, green onions, and nori."
    ]
  },
  {
    id: "51",
    title: "Fluffy Pancakes",
    image: breakfast1,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1/2 tsp salt",
      "2 eggs",
      "1 3/4 cups milk",
      "1/4 cup melted butter",
      "Maple syrup",
      "Fresh berries"
    ],
    steps: [
      "Mix flour, sugar, baking powder, and salt.",
      "Whisk eggs, milk, and melted butter.",
      "Combine wet and dry ingredients until just mixed.",
      "Heat a griddle over medium heat.",
      "Pour 1/4 cup batter for each pancake.",
      "Cook until bubbles form, then flip.",
      "Serve with maple syrup and fresh berries."
    ]
  },
  {
    id: "52",
    title: "Blueberry Pancakes",
    image: breakfast2,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "2 eggs",
      "1 3/4 cups milk",
      "1/4 cup butter",
      "1 cup blueberries",
      "Maple syrup"
    ],
    steps: [
      "Mix dry ingredients in a bowl.",
      "Whisk eggs, milk, and melted butter.",
      "Combine wet and dry ingredients.",
      "Gently fold in blueberries.",
      "Cook on a hot griddle until golden.",
      "Flip when bubbles appear.",
      "Serve with maple syrup."
    ]
  },
  {
    id: "53",
    title: "Banana Pancakes",
    image: breakfast3,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 ripe bananas",
      "2 eggs",
      "1/2 cup flour",
      "1 tsp baking powder",
      "1/2 tsp cinnamon",
      "1 tbsp honey",
      "Butter for cooking"
    ],
    steps: [
      "Mash bananas in a bowl.",
      "Add eggs and mix well.",
      "Stir in flour, baking powder, and cinnamon.",
      "Heat butter on a griddle.",
      "Pour batter and cook until golden.",
      "Flip and cook other side.",
      "Drizzle with honey before serving."
    ]
  },
  {
    id: "54",
    title: "Chocolate Chip Pancakes",
    image: breakfast4,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "2 eggs",
      "1 3/4 cups milk",
      "1/4 cup butter",
      "1 cup chocolate chips",
      "Whipped cream"
    ],
    steps: [
      "Mix flour, sugar, and baking powder.",
      "Whisk eggs, milk, and melted butter.",
      "Combine wet and dry ingredients.",
      "Fold in chocolate chips.",
      "Cook on griddle until bubbles form.",
      "Flip and cook until golden.",
      "Serve with whipped cream."
    ]
  },
  {
    id: "55",
    title: "Buttermilk Pancakes",
    image: breakfast5,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1 tsp baking soda",
      "2 cups buttermilk",
      "2 eggs",
      "1/4 cup melted butter",
      "Butter and syrup"
    ],
    steps: [
      "Mix dry ingredients together.",
      "Whisk buttermilk, eggs, and melted butter.",
      "Combine wet and dry ingredients.",
      "Let batter rest for 5 minutes.",
      "Cook on hot griddle until golden.",
      "Flip once bubbles appear.",
      "Serve with butter and syrup."
    ]
  },
  {
    id: "56",
    title: "Protein Pancakes",
    image: breakfast6,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Healthy",
    ingredients: [
      "1 cup oats",
      "2 ripe bananas",
      "4 eggs",
      "1/4 cup protein powder",
      "1 tsp cinnamon",
      "1 tsp vanilla",
      "Greek yogurt for serving"
    ],
    steps: [
      "Blend oats into flour.",
      "Add bananas, eggs, protein powder, cinnamon, and vanilla.",
      "Blend until smooth.",
      "Pour onto hot griddle.",
      "Cook until edges set, then flip.",
      "Cook until golden brown.",
      "Serve with Greek yogurt."
    ]
  },
  {
    id: "57",
    title: "Lemon Ricotta Pancakes",
    image: breakfast7,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "1 1/2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1 cup ricotta",
      "3/4 cup milk",
      "2 eggs",
      "Zest of 2 lemons",
      "2 tbsp lemon juice",
      "Powdered sugar"
    ],
    steps: [
      "Mix flour, sugar, and baking powder.",
      "Whisk ricotta, milk, eggs, lemon zest, and juice.",
      "Combine wet and dry ingredients.",
      "Cook on griddle until golden.",
      "Flip when bubbles form.",
      "Dust with powdered sugar.",
      "Serve with fresh berries."
    ]
  },
  {
    id: "58",
    title: "Strawberry Pancakes",
    image: breakfast8,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "2 eggs",
      "1 3/4 cups milk",
      "2 cups strawberries",
      "Whipped cream",
      "Maple syrup"
    ],
    steps: [
      "Dice strawberries, reserving some for topping.",
      "Mix dry ingredients.",
      "Whisk eggs and milk.",
      "Combine wet and dry, fold in diced strawberries.",
      "Cook pancakes on griddle.",
      "Stack and top with whipped cream.",
      "Garnish with fresh strawberries and syrup."
    ]
  },
  {
    id: "59",
    title: "Cinnamon Roll Pancakes",
    image: breakfast9,
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    cuisine: "American",
    ingredients: [
      "2 cups flour",
      "2 eggs",
      "1 3/4 cups milk",
      "1/4 cup butter",
      "1/2 cup brown sugar",
      "2 tbsp cinnamon",
      "4 oz cream cheese",
      "1 cup powdered sugar"
    ],
    steps: [
      "Make pancake batter as usual.",
      "Mix butter, brown sugar, and cinnamon for swirl.",
      "Pour batter on griddle.",
      "Pipe cinnamon mixture in a spiral on top.",
      "Flip carefully and cook through.",
      "Mix cream cheese and powdered sugar for glaze.",
      "Drizzle glaze over pancakes."
    ]
  },
  {
    id: "60",
    title: "Dutch Baby Pancake",
    image: breakfast10,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "European",
    ingredients: [
      "3 eggs",
      "1/2 cup flour",
      "1/2 cup milk",
      "2 tbsp sugar",
      "1 tsp vanilla",
      "3 tbsp butter",
      "Powdered sugar",
      "Lemon wedges"
    ],
    steps: [
      "Preheat oven to 220°C (425°F).",
      "Blend eggs, flour, milk, sugar, and vanilla.",
      "Melt butter in a cast iron skillet in the oven.",
      "Pour batter into hot skillet.",
      "Bake for 20 minutes until puffy and golden.",
      "Dust with powdered sugar.",
      "Serve immediately with lemon wedges."
    ]
  }
];
