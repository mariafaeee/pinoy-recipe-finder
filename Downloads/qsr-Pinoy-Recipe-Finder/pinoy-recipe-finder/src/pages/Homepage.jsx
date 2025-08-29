import { Link } from "react-router-dom"; 
import recipes from "../data/recipes"; // recipe list
import useFavorites from "../hooks/useFavorites";
import { useState } from "react";
import { Heart } from "lucide-react"; // icon lib (already included in shadcn/ui setup)

export default function Homepage() {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const [search, setSearch] = useState("");
  const [clickedId, setClickedId] = useState(null); // track which heart was clicked

  // Filter recipes by search
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search for a recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-xl shadow 
                     focus:outline-none focus:ring-2 focus:ring-[#63686E] 
                     focus:scale-105 transition-transform duration-200"
        />
      </div>

      <h2 className="text-2xl font-bold mb-4 text-center">Tatak Pinoy</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => {
            const isFavorite = favorites.some((r) => r.id === recipe.id);
            return (
              <div
                key={recipe.id}
                className="bg-white shadow-lg rounded-2xl border border-gray-200 
                           flex flex-col overflow-hidden relative 
                           hover:shadow-2xl hover:scale-105 transition-transform duration-300"
              >
                {/* Favorite Heart */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); 
                    setClickedId(recipe.id); // trigger animation
                    setTimeout(() => setClickedId(null), 300); // reset after 300ms
                    isFavorite
                      ? removeFavorite(recipe.id)
                      : addFavorite(recipe);
                  }}
                  className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow 
                             hover:scale-110 transition-transform z-10 ${
                               clickedId === recipe.id ? "animate-pingOnce" : ""
                             }`}
                >
                  <Heart
                    className={`h-6 w-6 transition-transform duration-300 ${
                      isFavorite
                        ? "fill-red-500 text-red-500 scale-110"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                {/* Recipe Image */}
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full aspect-square object-cover hover:opacity-90 transition"
                />

                {/* Recipe Info */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <h3 className="text-lg font-semibold text-center mb-4">
                    {recipe.name}
                  </h3>

                  {/* Single View Guide Button - Grayish #63686E */}
                  <Link
                    to={`/recipe/${recipe.id}`}
                    className="block w-full bg-[#63686E] text-white px-4 py-2 rounded-lg text-center font-semibold 
                               hover:bg-[#4f5358] transition transform hover:scale-105"
                  >
                    Recipe Guide
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No recipes found.
          </p>
        )}
      </div>
    </div>
  );
}
