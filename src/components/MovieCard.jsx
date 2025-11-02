import "../css/MovieCard.css";
function MovieCard({ movie }) {
	function onFavClick() {
		alert("clicked!");
	}

	return (
		<>
			<div className="movie-card"></div>
			<div className="movie-postet">
				<img src={movie.url} alt={movie.title} />
				<div className="moive-overlay">
					<button className="favorite-btn" onClick={onFavClick}>
						❤︎‬
					</button>
				</div>
			</div>

			<div className="movie-info">
				<h3>{movie.title}</h3>
				<p>{movie.release_date}</p>
			</div>
		</>
	);
}

export default MovieCard;
