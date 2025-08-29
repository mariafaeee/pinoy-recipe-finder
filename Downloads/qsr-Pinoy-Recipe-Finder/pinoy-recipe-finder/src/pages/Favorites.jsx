import useFavorites from "../hooks/useFavorites";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Favorite Recipes</h2>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white shadow-lg rounded-2xl border border-gray-200 
                         flex flex-col overflow-hidden relative 
                         hover:shadow-2xl hover:scale-105 transition-transform duration-300"
            >
              {/* Favorite Heart (remove) */}
              <button
                onClick={() => removeFavorite(recipe.id)}
                className="absolute top-3 right-3 p-2 bg-white rounded-full shadow 
                           hover:scale-110 transition-transform z-10"
              >
                <Heart className="h-6 w-6 fill-red-500 text-red-500" />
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
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No favorites added yet.</p>
      )}
    </div>
  );
}
