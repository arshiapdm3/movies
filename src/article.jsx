import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        fetch("/api/v1/movies?page=1")
            .then(res => res.json())
            .then(data => {
                const movie = data.data.find(m => m.id === 1);
                if (!movie) return;

                setMovie({
                    title: movie.title,
                    year: movie.year,
                    imdb_rating: movie.imdb_rating,
                    country: movie.country,
                    genres: movie.genres,
                    image: movie.images[0]
                });
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    if (!movie) return <p className="loading">Loading...</p>;

    return (
        <div className="movie-card">
            <img src={movie.image} alt={movie.title} className="movie-image" />
            <h1 className="movie-title">{movie.title}</h1>
            <p className="movie-info"><strong>Year:</strong> {movie.year}</p>
            <p className="movie-info"><strong>IMDB:</strong> {movie.imdb_rating}</p>
            <p className="movie-info"><strong>Country:</strong> {movie.country}</p>
            <p className="movie-info"><strong>Genres:</strong> {movie.genres.join(", ")}</p>
        </div>
    );
}

export default App;