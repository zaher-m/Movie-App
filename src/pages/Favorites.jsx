import { useMovieContext } from "../contexts/MovieContext";
import "../css/Favorites.css";
function Favorites() {
	const { favorites } = useMovieContext();
	console.log(favorites);

	return (
		<>
			<div className="favorites-empty">
				<h2>No Favorite Movies Yet!!</h2>
				<p>Start adding movies.....</p>
			</div>
		</>
	);
}

export default Favorites;
