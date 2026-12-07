
export type Recipe = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    description: "A classic Neapolitan-style pizza topped with tomato, mozzarella, and fresh basil.",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Fresh basil"
    ],
    steps: [
      "Stretch the dough into a round base.",
      "Spread tomato sauce over the base.",
      "Add mozzarella cheese.",
      "Bake until the crust is golden and finish with basil."
    ]
  },
  {
    id: "veggie-burger",
    title: "Veggie Burger",
    description: "A satisfying vegetable patty served with crisp lettuce, tomato, and melted cheese.",
    emoji: "🍔",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "Burger buns",
      "Vegetable patty",
      "Lettuce",
      "Tomato",
      "Cheese"
    ],
    steps: [
      "Cook the vegetable patty according to its instructions.",
      "Toast the burger buns.",
      "Add lettuce, patty, tomato and cheese.",
      "Add your favourite sauce and close the burger."
    ]
  },
  {
    id: "creamy-pasta",
    title: "Creamy Pasta",
    description: "Tender pasta tossed in a smooth garlic cream sauce with parmesan.",
    emoji: "🍝",
    minutes: 30,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "Pasta",
      "Butter",
      "Garlic",
      "Fresh cream",
      "Parmesan cheese",
      "Salt and pepper"
    ],
    steps: [
      "Cook the pasta according to the package instructions.",
      "Melt butter and saute the garlic.",
      "Add cream and parmesan cheese.",
      "Mix the cooked pasta with the sauce and serve."
    ]
  },
  {
    id: "fresh-sushi",
    title: "Fresh Sushi",
    description: "A simple sushi roll filled with seasoned rice, cucumber, and creamy avocado.",
    emoji: "🍣",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: [
      "Sushi rice",
      "Nori sheets",
      "Cucumber",
      "Avocado",
      "Soy sauce"
    ],
    steps: [
      "Prepare the sushi rice according to its instructions.",
      "Place a nori sheet on a clean rolling mat.",
      "Spread rice and add cucumber and avocado.",
      "Roll carefully and cut into bite-sized pieces."
    ]
  }
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
