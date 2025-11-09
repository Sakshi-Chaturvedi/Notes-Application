import { useForm } from "react-hook-form";
import "./AddNotes.css";
import { useContext, useState } from "react";
import { NotesContext, ThemeContext } from "../../Wrapper";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";

const AddNotes = () => {
  const Navigate = useNavigate();

  const { theme, toggleTheme } = useContext(ThemeContext);
  const { notes, setNotes } = useContext(NotesContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleNotes = (data) => {
    const newnote = {
      id: nanoid(),
      title: data.title,
      content: data.content,
      tag: data.tag,
    };

    setNotes((prev) => [...prev, newnote]);
    reset();
  };

  const handleAfterSave = () => {
    Navigate(-1);
  };

  return (
    <>
      <div className="AddNotesPage">
        <div className="formPage">
          <div className="headings">
            <h1>New Notes</h1>
            <p>Create a new note to organize your thoughts.</p>
          </div>

          <form className="addNoteForm" onSubmit={handleSubmit(handleNotes)}>
            <div className="p1">
              <span>Title</span>

              <input
                className="inputFiled"
                type="text"
                placeholder="Your Note Title"
                {...register("title", { required: true })}
              />
              {errors.title && <span className="error">Title is required</span>}
            </div>
            <div className="p1">
              <span>Content</span>
              <textarea
                className="inputFiled"
                placeholder="Start writing your note here..."
                {...register("content", { required: true })}
                rows={8}
                cols={100}
              />
              {errors.content && (
                <span className="error">Content is required</span>
              )}
            </div>

            <div className="p1">
              <span>Tags</span>
              <input
                className="inputFiled"
                type="text"
                placeholder="Add tags (e.g., work,personal)"
                {...register("tag")}
              />
            </div>

            <div className="p2">
              <button
                onClick={handleAfterSave}
                type="submit"
                className="savebtn"
              >
                Save
              </button>
              <button
                onClick={() => reset()}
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
    </>
  );
};

export default AddNotes;
