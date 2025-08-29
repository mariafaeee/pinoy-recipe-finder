import { useContext } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";

export default function useFavorites() {
  return useContext(FavoritesContext);
}
