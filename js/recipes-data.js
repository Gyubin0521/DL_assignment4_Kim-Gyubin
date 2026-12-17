// Ingredients are the items a recipe looks for on the shelf.
// Pantry items are basics the user is assumed to have, so they never count as missing.
const RECIPES = [
  { id: "egg-rice", name: "Soy egg rice", tool: "stove", minutes: 8, ingredients: ["rice", "egg"], pantry: ["oil", "soy sauce"],
    steps: ["Heat the rice until steaming.", "Fry the egg in a little oil until the white and yolk are set.", "Put the egg on the rice and add a spoon of soy sauce."] },
  { id: "kimchi-fried-rice", name: "Kimchi fried rice", tool: "stove", minutes: 12, ingredients: ["kimchi", "rice", "egg"], pantry: ["oil"],
    steps: ["Chop the kimchi and fry it in oil for 3 minutes.", "Add the rice and stir until it is hot all the way through.", "Fry the egg until set and put it on top."] },
  { id: "tofu-kimchi", name: "Warm tofu with kimchi", tool: "microwave", minutes: 5, ingredients: ["tofu", "kimchi"], pantry: ["sesame oil"],
    steps: ["Drain the tofu and slice it onto a plate.", "Cover and microwave until steaming, about 2 minutes.", "Add the kimchi and a few drops of sesame oil."] },
  { id: "mug-omelette", name: "Mug omelette", tool: "microwave", minutes: 4, ingredients: ["egg", "cheese", "spinach"], pantry: ["salt"],
    steps: ["Beat the egg in a large mug with torn spinach and a pinch of salt.", "Microwave in 30-second bursts, stirring each time, until no liquid egg is left.", "Add the cheese and rest for 1 minute."] },
  { id: "french-toast", name: "French toast", tool: "stove", minutes: 10, ingredients: ["bread", "egg", "milk"], pantry: ["oil", "sugar"],
    steps: ["Beat the egg with a splash of milk.", "Soak the bread on both sides.", "Fry on medium heat until browned and cooked through, then add sugar."] },
  { id: "ham-cheese-toast", name: "Ham and cheese toastie", tool: "stove", minutes: 7, ingredients: ["bread", "ham", "cheese"], pantry: [],
    steps: ["Put the ham and cheese between two slices of bread.", "Toast in a dry pan on low heat for 2 to 3 minutes a side.", "Eat when the cheese has melted."] },
  { id: "tuna-rice", name: "Tuna rice bowl", tool: "microwave", minutes: 4, ingredients: ["tuna", "rice", "cucumber"], pantry: ["soy sauce"],
    steps: ["Microwave the rice until steaming.", "Drain the tuna and slice the cucumber.", "Put both on the rice with a little soy sauce."] },
  { id: "banana-oats", name: "Banana overnight oats", tool: "none", minutes: 5, ingredients: ["oats", "milk", "banana"], pantry: [],
    steps: ["Mix equal amounts of oats and milk in a jar.", "Slice in the banana.", "Close and leave in the fridge overnight. Eat the next morning."] },
  { id: "yogurt-banana", name: "Banana yogurt cup", tool: "none", minutes: 2, ingredients: ["yogurt", "banana"], pantry: [],
    steps: ["Slice the banana into a cup.", "Spoon the yogurt over it.", "Eat right away."] },
  { id: "ham-salad", name: "Ham and cucumber salad", tool: "none", minutes: 6, ingredients: ["lettuce", "cucumber", "ham"], pantry: ["oil", "vinegar"],
    steps: ["Wash the lettuce and cucumber.", "Tear the lettuce and slice the cucumber and ham.", "Toss with a little oil and vinegar."] },
  { id: "loaded-ramen", name: "Clear-the-shelf ramen", tool: "stove", minutes: 9, ingredients: ["ramen", "egg", "green onion", "mushroom"], pantry: [],
    steps: ["Boil the water from the packet instructions with the sliced mushroom.", "Add the noodles and soup powder.", "Stir in the egg, cook until it is set, and finish with green onion."] },
  { id: "potato-cheese", name: "Cheesy microwave potato", tool: "microwave", minutes: 9, ingredients: ["potato", "cheese"], pantry: ["salt"],
    steps: ["Wash the potato and pierce it all over with a fork.", "Microwave for 6 to 8 minutes, turning once, until soft in the middle.", "Cut it open and add salt and cheese."] },
  { id: "tomato-egg", name: "Tomato and egg stir-fry", tool: "stove", minutes: 10, ingredients: ["tomato", "egg", "green onion"], pantry: ["oil", "salt"],
    steps: ["Scramble the egg in oil until set, then take it out.", "Cook the chopped tomato until it turns saucy.", "Put the egg back, add salt and green onion, and stir."] },
  { id: "tofu-soup", name: "Tofu and mushroom soup", tool: "stove", minutes: 12, ingredients: ["tofu", "mushroom", "onion"], pantry: ["soy sauce"],
    steps: ["Simmer sliced onion and mushroom in two cups of water for 6 minutes.", "Add cubed tofu and a spoon of soy sauce.", "Simmer for 3 more minutes."] },
  { id: "kimchi-cheese-ramen", name: "Kimchi cheese ramen", tool: "stove", minutes: 7, ingredients: ["ramen", "kimchi", "cheese"], pantry: [],
    steps: ["Boil the water from the packet instructions with the chopped kimchi.", "Add the noodles and a little less soup powder than usual, because kimchi is salty.", "Turn off the heat and melt the cheese on top."] },
  { id: "tteokbokki", name: "Tteokbokki", tool: "stove", minutes: 15, ingredients: ["rice cake", "fish cake", "green onion"], pantry: ["gochujang", "sugar", "soy sauce"],
    steps: ["Stir a large spoon of gochujang, a spoon of sugar and a spoon of soy sauce into two cups of water and bring to a boil.", "Add the rice cakes and sliced fish cake.", "Simmer for 8 to 10 minutes, stirring often, until the rice cakes are soft and the sauce is thick. Add the green onion."] },
  { id: "malatang", name: "Dorm malatang", tool: "stove", minutes: 15, ingredients: ["malatang sauce", "glass noodles", "bok choy", "mushroom", "tofu"], pantry: [],
    steps: ["Soak the glass noodles as the package says.", "Boil three cups of water with the malatang sauce.", "Add the mushroom, tofu and noodles and simmer for 5 minutes.", "Add the bok choy and cook for 2 more minutes."] }
];

const TOOL_NAMES = { none: "No cooking", microwave: "Microwave", stove: "Stove" };

const KNOWN_INGREDIENTS = new Set(RECIPES.flatMap((recipe) => recipe.ingredients));
