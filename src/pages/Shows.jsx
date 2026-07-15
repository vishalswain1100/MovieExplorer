import MovieSection3 from "../components/MovieSection3";
import movies from "../data/movies";

function Shows() {
  return (
    <div className="movies-page">

<MovieSection3
        title="Hot Picks"
        movies={movies.filter(movie => movie.category === "Hot")}
      />

      <MovieSection3
        title="Dramas"
        movies={movies.filter(movie => movie.category === "Dramas")}
      />

      

      <MovieSection3
        title="Animated"
        movies={movies.filter(movie => movie.category === "Animation")}
      />

    </div>
  );
}

export default Shows;