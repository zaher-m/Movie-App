import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";
function MovieCard({ movie }) {
	const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
	const isFav = isFavorite(movie.id);

	function onFavClick() {
		if (isFav) removeFromFavorites(movie);
		else addToFavorites(movie);
	}

	return (
		<div className="movie-card">
			<div className="movie-post">
				<img
					src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
					alt={movie.title}
				/>
				<div className="movie-overlay">
					<button
						className={`favorite-btn ${isFav ? "active" : ""}`}
						onClick={onFavClick}>
						{isFav ? "💔" : "❤︎"}
					</button>
				</div>
			</div>

			<div className="movie-info">
				<h3>{movie.title}</h3>
				<p>{movie.release_date?.split("-")[0]}</p>
			</div>
		</div>
	);
}
export default MovieCard;
