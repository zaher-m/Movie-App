import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
	const [favorites, setFavorites] = useState([]);

	const addToFavorites = (movie) => {
		setFavorites((prev) => {
			if (prev.find((m) => m.id === movie.id)) return prev;
			const updated = [...prev, movie];
			localStorage.setItem("favorites", JSON.stringify(updated));
			return updated;
		});
	};

	const removeFromFavorites = (movie) => {
		setFavorites((prev) => {
			const updated = prev.filter((item) => item.id !== movie.id);
			localStorage.setItem("favorites", JSON.stringify(updated));
			return updated;
		});
	};

	const isFavorite = (movieId) => favorites.some((m) => m.id === movieId);

	const value = {
		favorites,
		addToFavorites,
		removeFromFavorites,
		isFavorite,
	};

	return (
		<MovieContext.Provider value={value}>{children}</MovieContext.Provider>
	);
};
