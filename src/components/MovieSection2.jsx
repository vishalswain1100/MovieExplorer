import "../css/MovieSection2.css";
import "../css/MovieCard.css";
import MovieCard from "./MovieCard";

function MovieSection2({ title, movies }) {
  return (
    <section className="movie-section2">

      <h2>{title}</h2>

      <div className="movie-row">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>

    </section>
  );
}

export default MovieSection2;