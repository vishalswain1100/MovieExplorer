import "../css/MovieCard.css";
function MovieCard({ movie }) {
  return (
    <div className="movie-card">

      <img src={movie.image} alt={movie.title} />

      <h4>{movie.title}</h4>

    </div>
  );
}

export default MovieCard;