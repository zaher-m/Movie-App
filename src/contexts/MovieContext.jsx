import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
	const [favorites, setFavorites] = useState([]);

	useEffect(() => {
		const savedFavorites = localStorage.getItem("favorites");
		if (savedFavorites) {
			setFavorites(JSON.parse(savedFavorites));
		}
	}, []);

	useEffect(() => {
		localStorage.setItem("favorites", JSON.stringify(favorites));
	}, [favorites]);

	const addToFavorites = (movie) => {
		setFavorites((prev) => {
			if (prev.find((m) => m.id === movie.id)) return prev;
			return [...prev, movie];
		});
	};
	const removeFromFavorites = (movie) => {
		setFavorites((prev) =>
			prev.filter((item) => {
				return item.id !== movie.id;
			})
		);
	};
	const isFavorite = (movieId) => {
		return favorites.some((m) => m.id === movieId);
	};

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
