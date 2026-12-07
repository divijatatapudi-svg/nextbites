import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map(({ id }) => ({ id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (recipe === undefined) {
    notFound();
  }

  return (
    <main className="recipe-page">
      <Link href="/" className="back-link">
        &larr; Back to recipes
      </Link>

      <h1>
        {recipe.emoji} {recipe.title}
      </h1>
      <p className="recipe-description">{recipe.description}</p>

      <div className="recipe-meta">
        <span>{recipe.cuisine}</span>
        <span>{recipe.minutes} min</span>
        <span>{recipe.difficulty}</span>
      </div>

      <section className="recipe-section">
        <h2>Ingredients</h2>
        <ul>
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <section className="recipe-section">
        <h2>Cooking Instructions</h2>
        <ol>
          {recipe.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
