import "../css/categorypanel.css";
import { useNavigate } from "react-router-dom";
function CategoryPanel() {
const navigate = useNavigate();
    const categories = [
        "Action",
        "Adventure",
        "Animation",
        "Comedy",
        "Crime",
        "Drama",
        "Fantasy",
        "Horror",
        "Mystery",
        "Romance",
        "Sci-Fi",
        "Thriller"
    ];

    return (
        <div className="category-panel">

            {categories.map((category, index) => (

               <button
    key={index}
    className="category-item"
    onClick={() => navigate(`/categories/${category}`)}
>
    {category}
</button>

            ))}

        </div>
    );
}

export default CategoryPanel;