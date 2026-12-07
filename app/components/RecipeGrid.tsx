"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../data/recipes";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [search, setSearch] = useState("");

  const searchTerm = search.toLowerCase();
  const filteredRecipes = recipes.filter(
    (recipe) =>
      recipe.title.toLowerCase().includes(searchTerm) ||
      recipe.cuisine.toLowerCase().includes(searchTerm),
  );

  return (
    <>
      <input
        type="search"
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search recipes or cuisines..."
        aria-label="Search recipes or cuisines"
      />

      {filteredRecipes.length === 0 ? (
        <p className="empty">
          No recipes match &quot;{search}&quot;. Try another search.
        </p>
      ) : (
        <div className="grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
}
