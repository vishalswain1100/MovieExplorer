import HeroBanner from "../components/HeroBanner";
import MovieSection from "../components/MovieSection";
import movies from "../data/movies";

function Home() {
  return (
    <>
      <HeroBanner />
     
      <MovieSection
        title="Sci-Fi"
        movies={movies.filter(movie => movie.category === "Sci-Fi")}
      />

      <MovieSection
        title="Action"
        movies={movies.filter(movie => movie.category === "Action")}
      />

      <MovieSection
        title="Anime"
        movies={movies.filter(movie => movie.category === "Anime")}
      />
      <MovieSection
        title="Romance"
        movies={movies.filter(movie => movie.category === "Romance")}
      />
      <MovieSection
        title="Horror"
        movies={movies.filter(movie => movie.category === "Horror")}
      />
   
    </>
   
  );
}

export default Home;