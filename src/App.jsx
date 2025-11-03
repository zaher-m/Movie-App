import "./css/App.css";
import Home from "./pages/Home.jsx";
import Favorites from "./pages/Favorites.jsx";
import NavBar from "./components/NavBar";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";

function App() {
	return (
		<MovieProvider>
			<div>
				<NavBar></NavBar>
				<main className="main-content">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/favorites" element={<Favorites />} />
					</Routes>
				</main>
			</div>
		</MovieProvider>
	);
}
export default App;
