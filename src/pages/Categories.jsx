import { useParams } from "react-router-dom";
import MovieSection3 from "../components/MovieSection3";
import movies from "../data/movies";

function Categories() {

    const genres = [
        "Action",
        "Sci-Fi",
        "Romance",
        "Horror",
        "Anime",
        "Award",
        "Trend"
    ];

const { genre } = useParams();
   const filteredMovies = movies.filter(
    movie => movie.category === genre
);
return (
  <div className="movies-page">

    <MovieSection3
      title={genre}
      movies={filteredMovies}
    />

  </div>
);
}

export default Categories;