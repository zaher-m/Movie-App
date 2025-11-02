import MovieCard from "../components/MovieCard";
import { useState } from "react";
import "../css/Home.css";

function Home() {
	const [searchQuery, setSearchQuery] = useState("");
	const movies = [
		{ id: 1, title: "Oracle", release_date: "2029" },
		{ id: 2, title: "Python", release_date: "2021" },
		{ id: 3, title: "Css", release_date: "2022" },
		{ id: 4, title: "Dove", release_date: "2024" },
	];

	const search = (e) => {
		e.preventDefault();
		alert(searchQuery);
		setSearchQuery("XCC");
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
			</div>
		</>
	);
}

export default Home;
