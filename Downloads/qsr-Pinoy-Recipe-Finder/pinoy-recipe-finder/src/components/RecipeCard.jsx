import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      {/* IMAGE INSERTION: Replace with your recipe.image */}
      <img src={recipe.image} alt={recipe.name} />

      <h3>{recipe.name}</h3>
      <Link to={`/recipe/${recipe.id}`}>View Recipe</Link>
    </div>
  );
}
