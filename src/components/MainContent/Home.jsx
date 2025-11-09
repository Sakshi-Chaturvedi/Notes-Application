import { useNavigate } from "react-router-dom";
import "./Home.css";
import { useContext, useState } from "react";
import { NotesContext } from "../../Wrapper";
import { SearchContext } from "../../SearchContext"; // ✅

const Sidebar = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const navigate = useNavigate();
  const { notes } = useContext(NotesContext);
  const { searchText } = useContext(SearchContext); // ✅

  // ✅ Filter by category
  const categoryFilteredNotes =
    selectedFilter === "All"
      ? notes
      : notes.filter(
          (note) =>
            note.tag?.toLowerCase() === selectedFilter.toLowerCase()
        );

  // ✅ Then filter by search
  const finalNotes = categoryFilteredNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchText.toLowerCase()) ||
      note.content.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="homePage">
      <div className="sideBar">
        <h3>Categories</h3>
        <div className="filterOptions">
          <ul>
            <li
              onClick={() => setSelectedFilter("All")}
              className={selectedFilter === "All" ? "active" : ""}
            >
              <span className="material-symbols-outlined">docs</span>
              <p>All Notes</p>
            </li>

            <li
              onClick={() => setSelectedFilter("Personal")}
              className={selectedFilter === "Personal" ? "active" : ""}
            >
              <span className="material-symbols-outlined">person</span>
              <p>Personal</p>
            </li>

            <li
              onClick={() => setSelectedFilter("Work")}
              className={selectedFilter === "Work" ? "active" : ""}
            >
              <span className="material-symbols-outlined">work</span>
              <p>Work</p>
            </li>

            <li
              onClick={() => setSelectedFilter("Ideas")}
              className={selectedFilter === "Ideas" ? "active" : ""}
            >
              <span className="material-symbols-outlined">lightbulb</span>
              <p>Ideas</p>
            </li>
          </ul>
        </div>
      </div>

      {/* ✅ DISPLAY NOTES */}
      <div className="HomeScreen">
        <div className="notesContainer">
          {finalNotes.length > 0 ? (
            finalNotes.map((note) => (
              <div
                onClick={() => navigate(`/note/${note.id}`)}
                key={note.id}
                className="noteCard"
              >
                <h2>{note.title}</h2>
                <p>{note.content}</p>
                <span>{note.tag}</span>
              </div>
            ))
          ) : (
            <h3 className="noNotes">No results found 😕</h3>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
