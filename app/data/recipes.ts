
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian"
  },
  {
    id: "veggie-burger",
    title: "Veggie Burger",
    emoji: "🍔",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "American"
  },
  {
    id: "creamy-pasta",
    title: "Creamy Pasta",
    emoji: "🍝",
    minutes: 30,
    difficulty: "Easy",
    cuisine: "Italian"
  },
  {
    id: "fresh-sushi",
    title: "Fresh Sushi",
    emoji: "🍣",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Japanese"
  }
];
