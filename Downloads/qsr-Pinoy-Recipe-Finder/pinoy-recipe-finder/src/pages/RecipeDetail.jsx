import { useParams } from "react-router-dom";
import recipes from "../data/recipes.json";
import useFavorites from "../hooks/useFavorites";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(id));
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const [activeTab, setActiveTab] = useState("ingredients");

  if (!recipe)
    return <h2 className="text-center text-red-500">Recipe not found!</h2>;

  const isFavorite = favorites.some((r) => r.id === recipe.id);

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Recipe Image with Favorite */}
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        {/* smaller height */}
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-56 object-cover"
        />
        <button
          onClick={() =>
            isFavorite ? removeFavorite(recipe.id) : addFavorite(recipe)
          }
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:scale-110 transition"
        >
          <Heart
            className={`h-6 w-6 ${
              isFavorite ? "fill-red-400 text-red-400" : "text-gray-400"
            }`}
          />
        </button>
      </div>

      {/* Title + Description */}
      <h2 className="text-2xl font-bold text-center mt-4">{recipe.name}</h2>
      <p className="text-gray-600 text-center mt-1 text-sm">
        {recipe.description}
      </p>

      {/* Tabs */}
      <div className="flex justify-center gap-3 mt-4">
        <button
          onClick={() => setActiveTab("ingredients")}
          className={`px-4 py-1.5 rounded-lg font-medium text-sm transition ${
            activeTab === "ingredients"
              ? "bg-red-200 text-red-800 shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Ingredients & Instructions
        </button>
        <button
          onClick={() => setActiveTab("youtube")}
          className={`px-4 py-1.5 rounded-lg font-medium text-sm transition ${
            activeTab === "youtube"
              ? "bg-yellow-200 text-yellow-800 shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Cooking Guide Video
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-4 bg-white shadow rounded-xl p-4 text-sm">
        {activeTab === "ingredients" ? (
          <>
            <h3 className="text-lg font-semibold mb-2">Ingredients</h3>
            <ul className="list-disc list-inside mb-3">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="text-gray-700">
                  {ing}
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold mb-2">Instructions</h3>
            <ol className="list-decimal list-inside space-y-1">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="text-gray-700">
                  {step}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="text-center">
            {recipe.youtube ? (
              <a
                href={recipe.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2 bg-red-200 text-red-800 rounded-lg shadow hover:bg-red-300 transition"
              >
                Watch on YouTube
              </a>
            ) : (
              <p className="text-gray-500">
                No YouTube guide available for this recipe.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
