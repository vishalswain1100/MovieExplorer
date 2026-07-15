import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>
            Movie<span>Explorer</span>
          </h2>

          <p>
            Discover movies, TV shows and anime from one place.
          </p>
        </div>

        <div className="footer-links">

          <div>
            <h4>Explore</h4>

            <a href="#">Home</a>
            <a href="#">Movies</a>
            <a href="#">TV Shows</a>
            <a href="#">Trending</a>

          </div>

          <div>

            <h4>Support</h4>

            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>

          </div>

          <div>

            <h4>Follow Us</h4>

            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">YouTube</a>
            <a href="#">Discord</a>

          </div>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 MovieExplorer. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;