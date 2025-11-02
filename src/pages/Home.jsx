import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
	const [searchQuery, setSearchQuery] = useState("");
	const [movies, setMovies] = useState([]);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadPopularMovies = async () => {
			try {
				const popularMovies = await getPopularMovies();
				setMovies(popularMovies);
			} catch (err) {
				console.log(err);
				setError("Failed to load movies...");
			} finally {
				setLoading(false);
			}
		};
		loadPopularMovies();
	}, []);

	const search = async (e) => {
		e.preventDefault();
		if (!searchQuery.trim()) return;
		if (loading) return;
		try {
			const searchResult = await searchMovies(searchQuery);
			setMovies(searchResult);
			setError(null);
		} catch (err) {
			setError(err);
		} finally {
			setLoading(false);
		}
	};
	return (
		<>
			<div className="home">
				<form action="" onSubmit={search} className="search-form">
					<input
						type="text"
						placeholder="Search for movies..."
						className="search-input"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
					/>
					<button type="submit" className="search-btn">
						Search
					</button>
				</form>

				{error && <div className="error-message">{error}</div>}
				{loading ? (
					<div className="loading">Loading...</div>
				) : (
					<div className="movies-grid">
						{movies.map(
							(movie) =>
								movie.title
									.toLowerCase()
									.startsWith(searchQuery.toLowerCase()) && (
									<MovieCard movie={movie} key={movie.id}></MovieCard>
								)
						)}
					</div>
				)}
			</div>
		</>
	);
}

export default Home;
