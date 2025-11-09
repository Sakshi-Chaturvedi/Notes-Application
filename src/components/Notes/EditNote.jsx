import { useForm } from "react-hook-form";
import "./AddNotes.css";
import { useContext } from "react";
import { NotesContext, ThemeContext } from "../../Wrapper";
import { useNavigate, useParams } from "react-router-dom";

const EditNotes = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { notes, setNotes } = useContext(NotesContext);

  const { id } = useParams();
  const noteToEdit = notes.find((note) => note.id === id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: noteToEdit?.title,
      content: noteToEdit?.content,
      tag: noteToEdit?.tag,
    },
  });

  const handleUpdate = (data) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, ...data } : note
    );

    setNotes(updatedNotes);
    navigate(`/note/${id}`);
  };

  if (!noteToEdit) return <h2>Note Not Found</h2>;

  return (
    <div className="AddNotesPage">
      <div className="formPage">
        <div className="headings">
          <h1>Edit Note</h1>
          <p>Update your saved note.</p>
        </div>

        <form  style={{ width: "100%" }} className="addNoteForm" onSubmit={handleSubmit(handleUpdate)}>
          <div className="p1">
            <span>Title</span>
            <input
              className="inputFiled"
              type="text"
              {...register("title", { required: true })}
            />
            {errors.title && <span className="error">Title is required</span>}
          </div>

          <div className="p1">
            <span>Content</span>
            <textarea
              className="inputFiled"
              rows={8}
              {...register("content", { required: true })}
            />
            {errors.content && (
              <span className="error">Content is required</span>
            )}
          </div>

          <div className="p1">
            <span>Tags</span>
            <input className="inputFiled" type="text" {...register("tag")} />
          </div>

          <div className="p2">
            <button type="submit" className="savebtn">
              Update
            </button>
            <button
              onClick={() => navigate(-1)}
              type="button"
              className="cancelbtn"
            >
              Cancel
            </button>
          </div>
        </form>

        <button onClick={toggleTheme} className="themeIcon">
          <span className="material-symbols-outlined">
            {theme === "light" ? "dark_mode" : "light_mode"}
          </span>
        </button>
      </div>
    </div>
  );
};

export default EditNotes;
