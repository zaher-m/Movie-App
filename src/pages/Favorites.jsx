import { useMovieContext } from "../contexts/MovieContext";
import "../css/Favorites.css";
import MovieCard from "../components/MovieCard";
function Favorites() {
	const { favorites } = useMovieContext();

	return (
		<>
			{favorites.length === 0 ? (
				<div className="favorites-empty">
					<h2>No Favorite Movies Yet!!</h2>
					<p>Start adding movies.....</p>
				</div>
			) : (
				<div className="favorites-container">
					<h2>Your Favorite Movies ❤️</h2>
					<div className="movie-grid">
						{favorites.map((movie) => (
							<MovieCard key={movie.id} movie={movie} />
						))}
					</div>
				</div>
			)}
		</>
	);
}

export default Favorites;
