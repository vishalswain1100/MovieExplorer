import "../css/HeroBanner.css";
import { useState } from "react";
import trailer1 from "../assets/videos/Avengers.mp4";
import trailer2 from "../assets/videos/Interstellar.mp4";
import trailer3 from "../assets/videos/Chainsawman.mp4";
import trailer4 from "../assets/videos/GOT.mp4";


import image1 from "../assets/images/avengers.webp";
import image2 from "../assets/images/interstellar.jpg";

function HeroBanner() {

  const movies = [
    {
      title: "Avengers Endgame",
      video: trailer1,
      image: image1,
      year: "2020",
      genre: "Action",
      description: "After the devastating events of Avengers: Infinity War (2018), the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    },

    {
      title: "Interstellar",
      video: trailer2,
      image: image2,
      year: "2014",
      genre: "Sci-Fi",
      description:
        "In a dystopian future where Earth has become near-uninhabitable, a team of astronauts embark on a mission to find a new home for humanity.",
    },
    {
      title: "Chainsaw Man - The Movie: Reze Arc",
      video: trailer3,
      image: image2,
      year: "2025",
      genre: "Animation",
      description:
        "A direct sequel to the first season of the series Chainsaw Man, featuring Denji, a young man who co-exists with a chainsaw demon. Denji encounters a new romantic interest, but will his involvement place them both in danger?",
    },
    {
      title: "Game Of Thrones",
      video: trailer4,
      image: image2,
      year: "2011",
      genre: "Drama",
      description:
        "Noble families vie for control of Westeros and its Iron Throne, while an ancient threat beyond the Wall begins to stir.",
    },
  ];

  const [currentMovie, setCurrentMovie] = useState(0);

  const movie = movies[currentMovie];
const nextMovie = () => {
  setCurrentMovie((prevMovie) => (prevMovie + 1) % movies.length);
};

const prevMovie = () => {
  setCurrentMovie((prevMovie) =>
    prevMovie === 0 ? movies.length - 1 : prevMovie - 1
  );
};
 return (
  <div className="hero-banner">

    <video
      src={movie.video}
      autoPlay
      muted
      loop
      playsInline
      className="hero-video"
    />
    <button className="prev-btn" onClick={prevMovie}>
  ❮
</button>

<button className="next-btn" onClick={nextMovie}>
  ❯
</button>
<div className="hero-overlay">

  <div className="hero-content">

    <h1>{movie.title}</h1>

    <p className="movie-info">
      {movie.genre} • {movie.year}
    </p>

    <p className="description">
      {movie.description}
    </p>

    <div className="hero-buttons">

      <button className="watch-btn">
        ▶ Watch Now
      </button>

      <button className="list-btn">
        + My List
      </button>

    </div>

  </div>

</div>
  </div>
);
}

export default HeroBanner;