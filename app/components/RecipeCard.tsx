// app/components/RecipeCard.tsx
import Link from "next/link";
import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link className="card-link" href={`/recipe/${recipe.id}`}>
      <article className="card">
        <div className="card-art">{recipe.emoji}</div>
        <h3>{recipe.title}</h3>
        <div className="card-meta">
          <span>⏱ {recipe.minutes} min</span>
          <span>{recipe.difficulty}</span>
          <span>{recipe.cuisine}</span>
        </div>
      </article>
    </Link>
  );
}