import { useContext } from "react";
import "./NoteDetail.css";
import { NotesContext, ThemeContext } from "../../Wrapper";
import { useNavigate, useParams } from "react-router-dom";

const NoteDetails = () => {
  const navigate = useNavigate();

  const { theme, toggleTheme } = useContext(ThemeContext);

  const { notes, setNotes } = useContext(NotesContext);

  const { id } = useParams();

  const detailedNote = notes.find((note) => note.id === id);

  if (!detailedNote) return <h1>Sorry,Note Not Found</h1>;

  const handleDeleteNote = (id) => {
    const newNotes = notes.filter((note) => note.id !== id);
    setNotes(newNotes);
    navigate("/");
  };

  const handleEditNote = (id) => {
    navigate(`/editnote/${id}`);
  };

  return (
    <>
      <div className="noteDetailPage">
        <div className="InsideDiv">
          <div className="navigatePart">
            <button onClick={() => navigate("/")} className="backNav">
              <span class="material-symbols-outlined">arrow_left_alt</span>
            </button>

            <button className="themeChange" onClick={toggleTheme}>
              <span className="material-symbols-outlined">
                {theme === "light" ? "dark_mode" : "light_mode"}
              </span>
            </button>
          </div>

          <div className="mainPart">
            <div className="np1">
              <div className="headingsNoteDetail">
                <h1>My Thoughts on Project {detailedNote.title}</h1>
                <p>Last updated: October 26, 2023</p>
              </div>
              <div className="tagsbtn">
                <div className="p pw">{detailedNote.tag}</div>
                <div className="p pi">Ideas</div>
                <div className="p pl">Planning</div>
              </div>
              <div className="mainp">
                <p>{detailedNote.content}</p>
              </div>
            </div>
            <div className="np2">
              <button
                onClick={() => handleDeleteNote(detailedNote.id)}
                className="delete"
              >
                <span class="material-symbols-outlined">delete</span>Delete
              </button>
              <button
                onClick={() => handleEditNote(detailedNote.id)}
                className="edit"
              >
                <span class="material-symbols-outlined">edit</span>Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NoteDetails;
