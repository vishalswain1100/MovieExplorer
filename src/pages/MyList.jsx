import "../css/MyList.css";
function MyList() {
  return (
    <div className="movies-page empty-list">
      <h1>My List</h1>

      <p>Your list is empty.</p>
      <p> Add movies or TV shows to see them here.</p>
    </div>
  );
}

export default MyList;