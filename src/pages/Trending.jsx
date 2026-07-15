import MovieSection3 from "../components/MovieSection3";
import movies from "../data/movies";

function Trending() {
  return (
    <div className="movies-page">
      <MovieSection3
        title="Trending Now"
        movies={movies.filter(movie => movie.category === "Trend")}
      />
    </div>
  );
}

export default Trending;