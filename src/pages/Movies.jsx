import MovieSection2 from "../components/MovieSection2";
import movies from "../data/movies";

function Movies() {
  return (
    <div className="movies-page">

      <MovieSection2
        title="Award Winning"
        movies={movies.filter(movie => movie.category === "Award")}
      />

      <MovieSection2
        title="Top Trending"
        movies={movies.filter(movie => movie.category === "Trend")}
      />

      <MovieSection2
        title="Dive into Hogwarts"
        movies={movies.filter(movie => movie.category === "hp")}
      />

    </div>
  );
}

export default Movies;