import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Shows from "./pages/Shows";
import Trending from "./pages/Trending";
import MyList from "./pages/MyList";
import Categories from "./pages/Categories";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/mylist" element={<MyList />} />
        <Route path="/categories/:genre" element={<Categories />} />      
        </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;